<?php

namespace App\Http\Controllers\TJSL;

use App\Domain\TJSL\Traits\LdapTraits;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Domain\PUMK\MasterData\Models\MitraBinaanModels;
use App\Domain\TJSL\MasterData\Models\AnggaranTjsl;
use App\Domain\TJSL\MasterData\Models\Wilayah;
use App\Domain\TJSL\SektorPenyaluran\Regulator\Progress;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class DashboardController extends Controller
{

    public function index()
    {
        $listRegion = Wilayah::select('nama as name')->get()->toArray();
        // Get data settings
        $settingsMaps = DB::table('settings_pumk')->whereIn('name', ['google_maps_api_key', 'google_maps_api_id'])->get()->keyBy('name');

        $mapsKey = $settingsMaps->get('google_maps_api_key')->value ?? '';
        $mapsId = $settingsMaps->get('google_maps_api_id')->value ?? '';

        return Inertia::render('TJSL/Dashboard/Index', [
            'active' => $listRegion,
            'mapsKey' => $mapsKey,
            'mapsId' => $mapsId,
        ]);
    }

    public function getProgressBar(Request $request)
    {
        $year = $request->input('year', date('Y'));
        $month = $request->input('month', date('m'));
        if (strlen($month) === 1) {
            $month = '0' . $month;
        }
        $monthYear = $year . '_' . $month;

        $anggaran = DB::table('anggaran_tjsl_backup')
            ->where('month_year', $monthYear)
            ->first();

        $data = null;
        if ($anggaran) {
            $totalAnggaran = (int)$anggaran->total_alokasi;
            $totalRealisasi = (int)$anggaran->total_realisasi;
            $sisah_anggaran = $totalAnggaran - $totalRealisasi;

            $data = [
                'total_anggaran' => $totalAnggaran ?? 0,
                'sisah_anggaran' => $sisah_anggaran ?? 0,
                'realisasi' => $totalRealisasi ?? 0,
                'komitmen' => $totalAnggaran ?? 0,
                'percentage' => $totalAnggaran > 0 ? round(($totalRealisasi / $totalAnggaran) * 100, 2) : 0,
                'latestUpdate' => $anggaran && $anggaran->updated_at ? \Carbon\Carbon::parse($anggaran->updated_at)->format('d F Y H:i') . ' WIB' : null,
                'year' => $year,
            ];
        }

        return response()->json($data);
    }

    public function getDonutChartData(Request $request)
    {
        $year = $request->input('year', date('Y'));

        $dataAnggaran = AnggaranTjsl::with('anggaranDetails', 'tema')
            ->where('tahun', $year)->first();

        $alokasi = [];
        $realisasi = [];
        $komitmen = [];

        foreach ($dataAnggaran?->anggaranDetails ?? [] as $detail) {
            if ($detail->alokasi > 0) {
                $percentageAlokasi = $dataAnggaran->anggaranDetails->sum('alokasi') > 0 ? ($detail->alokasi / $dataAnggaran->anggaranDetails->sum('alokasi')) * 100 : 0;
                $alokasi[] = [
                    'name' => $detail->tema?->tema ?? '',
                    'total' => round($percentageAlokasi, 2),
                    'total_nominal' => (int)$detail->alokasi,
                    'count' => 1,
                ];
            }

            if ($detail->realisasi > 0) {
                $percentageRealisasi = $dataAnggaran->anggaranDetails->sum('realisasi') > 0 ? ($detail->realisasi / $dataAnggaran->anggaranDetails->sum('realisasi')) * 100 : 0;
                $realisasi[] = [
                    'name' => $detail->tema?->tema ?? '',
                    'total' => round($percentageRealisasi, 2),
                    'total_nominal' => (int)$detail->realisasi,
                    'count' => 1,
                ];
            }

            if ($detail->komitmen > 0) {
                $percentageKomitmen = $dataAnggaran->anggaranDetails->sum('komitmen') > 0 ? ($detail->komitmen / $dataAnggaran->anggaranDetails->sum('komitmen')) * 100 : 0;
                $komitmen[] = [
                    'name' => $detail->tema?->tema ?? '',
                    'total' => round($percentageKomitmen, 2),
                    'total_nominal' => (int)$detail->komitmen,
                    'count' => 1,
                ];
            }
        }

        return response()->json([
            'alokasi' => collect($alokasi),
            'realisasi' => collect($realisasi),
            'komitmen' => collect($komitmen),
        ]);
    }

    public function getBarChartData(Request $request)
    {
        $year = $request->input('year');
        if (!$request->has('year')) {
            $year = (int)date('Y');
        }

        $data = AnggaranTjsl::with('anggaranDetails')->where('tahun', $year)->first();

        if (!$data) {
            return response()->json([
                'categories' => [],
                'series' => [],
            ]);
        }

        $categories = $data->anggaranDetails->pluck('tema.tema')->toArray();
        // $categoryIds = $data->anggaranDetails->pluck('tema.id')->toArray();

        $series = [
            [
                'name' => 'Alokasi',
                'data' => $data->anggaranDetails->pluck('alokasi')->map(fn($value) => (float)$value)->toArray(),
            ],
            [
                'name' => 'Komitmen',
                'data' => $data->anggaranDetails->pluck('komitmen')->map(fn($value) => (float)$value)->toArray(),
            ],
            [
                'name' => 'Realisasi',
                'data' => $data->anggaranDetails->pluck('realisasi')->map(fn($value) => (float)$value)->toArray(),
            ],
        ];

        return response()->json([
            'categories' => $categories,
            'series' => $series,
        ]);
    }

    public function getPetaDetail($names)
    {
        // Initialize totals
        $show = [
            "totalKota" => 0,
            "totalMitra" => 0,
            "jumlahDana" => 0,
        ];

        $datas = Wilayah::with('lembagaPenerimaBantuan')->where('nama', $names)->first();
        $lembagaPenerimaBantuan = $datas->lembagaPenerimaBantuan->count() ?? 0;
        $idsLembaga = $datas->lembagaPenerimaBantuan->pluck('id');
        $lokasiLembaga = $datas->lembagaPenerimaBantuan->pluck('locations_id');
        $totalKabupatenKota = DB::table('locations')->whereIn('id', $lokasiLembaga)->groupBy('city')->count() ?? 0;
        $totalDanaBantuan = DB::table('proposal_tjsl')->whereIn('lembaga_penerima_bantuan_id', $idsLembaga)->groupBy('lembaga_penerima_bantuan_id')->sum('jumlah_bantuan') ?? 0;

        return [
            "totalKabupatenKota" => $totalKabupatenKota,
            "totalLembaga" => $lembagaPenerimaBantuan,
            "jumlahDana" => number_format($totalDanaBantuan, 0, ',', '.')
        ];
        //- Expand Sektor Bantuan dan Program Kegiatan"
        // tampilannya belum sesuai
    }
}

