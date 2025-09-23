<?php

namespace App\Http\Controllers\TJSL;

use App\Domain\TJSL\Traits\LdapTraits;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Domain\PUMK\MasterData\Models\MitraBinaanModels;
use App\Domain\TJSL\MasterData\Models\AnggaranTjsl;
use App\Domain\TJSL\SektorPenyaluran\Regulator\Progress;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class DashboardController extends Controller
{

    public function index()
    {
        // $listRegion = MitraBinaanModels::where("mitra_binaan_pumk.status", "selesai")
        //     ->leftJoin("lembaga_penyaluran_details_pumk", "mitra_binaan_pumk.id_lembaga_penyalur_details", "=", "lembaga_penyaluran_details_pumk.id")
        //     ->leftJoin("lembaga_penyaluran_pumk", "lembaga_penyaluran_pumk.id", "=", "lembaga_penyaluran_details_pumk.lembaga_penyaluran_pumk_id")
        //     ->leftJoin("lembaga_penyaluran_details_pumk_locations", "lembaga_penyaluran_details_pumk_locations.lembaga_penyaluran_details_pumk_id", "=", "lembaga_penyaluran_details_pumk.id")
        //     ->leftJoin("locations", 'lembaga_penyaluran_details_pumk_locations.locations_id', '=', 'locations.id')
        //     ->select([
        //         DB::raw('DISTINCT province as name')
        //     ])->get()->toArray();

        // Get data settings
        $settingsMaps = DB::table('settings_pumk')->whereIn('name', ['google_maps_api_key', 'google_maps_api_id'])->get()->keyBy('name');

        $mapsKey = $settingsMaps->get('google_maps_api_key')->value ?? '';
        $mapsId = $settingsMaps->get('google_maps_api_id')->value ?? '';

        return Inertia::render('TJSL/Dashboard/Index', [
            'active' => $listRegion ?? [],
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

        $anggaran = AnggaranTjsl::with('anggaranDetails')
            ->where('tahun', $year)
            ->first();

        $data = null;
        if ($anggaran) {
            $totalAnggaran = $anggaran->anggaranDetails->sum('alokasi');
            $totalRealisasi = $anggaran->anggaranDetails->sum('realisasi');
            $sisah_anggaran = $totalAnggaran - $totalRealisasi;

            $data = [
                'total_anggaran' => $totalAnggaran ?? 0,
                'sisah_anggaran' => $sisah_anggaran ?? 0,
                'realisasi' => $totalRealisasi ?? 0,
                'komitmen' => $totalAnggaran ?? 0,
                'percentage' => $totalAnggaran > 0 ? round(($totalRealisasi / $totalAnggaran) * 100, 2) : 0,
                'latestUpdate' => $anggaran && $anggaran->updated_at ? $anggaran->updated_at->format('d F Y H:i') . ' WIB' : null,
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
            $percentageAlokasi = $dataAnggaran->anggaranDetails->sum('alokasi') > 0 ? ($detail->alokasi / $dataAnggaran->anggaranDetails->sum('alokasi')) * 100 : 0;
            $alokasi[] = [
                'name' => $detail->tema?->tema ?? '',
                'total' => round($percentageAlokasi, 2),
                'total_nominal' => (int)$detail->alokasi,
                'count' => 1,
            ];
            $percentageRealisasi = $dataAnggaran->anggaranDetails->sum('realisasi') > 0 ? ($detail->realisasi / $dataAnggaran->anggaranDetails->sum('realisasi')) * 100 : 0;
            $realisasi[] = [
                'name' => $detail->tema?->tema ?? '',
                'total' => round($percentageRealisasi, 2),
                'total_nominal' => (int)$detail->realisasi,
                'count' => 1,
            ];
            $percentageKomitmen = $dataAnggaran->anggaranDetails->sum('komitmen') > 0 ? ($detail->komitmen / $dataAnggaran->anggaranDetails->sum('komitmen')) * 100 : 0;
            $komitmen[] = [
                'name' => $detail->tema?->tema ?? '',
                'total' => round($percentageKomitmen, 2),
                'total_nominal' => (int)$detail->komitmen,
                'count' => 1,
            ];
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
                'data' => $data->anggaranDetails->pluck('alokasi')->map(fn ($value) => (float)$value)->toArray(),
            ],
            [
                'name' => 'Komitmen',
                'data' => $data->anggaranDetails->pluck('komitmen')->map(fn ($value) => (float)$value)->toArray(),
            ],
            [
                'name' => 'Realisasi',
                'data' => $data->anggaranDetails->pluck('realisasi')->map(fn ($value) => (float)$value)->toArray(),
            ],
        ];

        return response()->json([
            'categories' => $categories,
            'series' => $series,
        ]);
    }
}
