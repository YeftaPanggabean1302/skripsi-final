<?php

namespace App\Http\Controllers\TJSL;

use App\Domain\TJSL\Traits\LdapTraits;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Domain\PUMK\MasterData\Models\MitraBinaanModels;
use App\Domain\TJSL\MasterData\Models\AnggaranTjsl;
use App\Domain\TJSL\MasterData\Models\AssessmentTJSL;
use App\Domain\TJSL\MasterData\Models\KriteriaLembagaPenyalur;
use App\Domain\TJSL\MasterData\Models\LembagaPenerimaBantuan;
use App\Domain\TJSL\MasterData\Models\Proposal;
use App\Domain\TJSL\MasterData\Models\StatusTJSL;
use App\Domain\TJSL\MasterData\Models\Wilayah;
use App\Domain\TJSL\SektorPenyaluran\Regulator\Progress;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class DashboardController extends Controller
{

    public function index()
    {
        $listProvinsi = Proposal::with('assessment', 'maps', 'spmPum')
            ->whereHas('assessment')
            ->whereHas('spmPum')
            ->get()
            ->flatMap(function ($proposal) {
                return $proposal->maps->map(fn($map) => [
                    'name' => $map->provinsi ?? null,
                ]);
            })
            ->filter(fn($item) => !is_null($item['name']))
            ->unique('name')
            ->values()
            ->toArray();

        // Get data settings
        $settingsMaps = DB::table('settings_tjsl')->whereIn('name', ['google_maps_api_key', 'google_maps_api_id'])->get()->keyBy('name');
        $mapsKey = $settingsMaps->get('google_maps_api_key')->value ?? env('GOOGLE_MAPS_API_KEY', '');
        $mapsId = $settingsMaps->get('google_maps_api_id')->value ?? env('GOOGLE_MAPS_API_ID', '');

        return Inertia::render('TJSL/Dashboard/Index', [
            'active' => $listProvinsi,
            'mapsKey' => $mapsKey,
            'mapsId' => $mapsId,
        ]);
    }

    public function getLocationProvinsi(Request $request)
    {
        $year = $request->input('year');

        $data = Proposal::with('assessment', 'maps', 'spmPum')
            ->whereHas('assessment', function ($query) use ($year) {
                $query->where('tahun_penyaluran', $year);
            })
            ->whereHas('spmPum')
            ->get()
            ->flatMap(function ($proposal) {
                return $proposal->maps->map(fn($map) => [
                    'name' => $map->provinsi ?? null,
                ]);
            })
            ->filter(fn($item) => !is_null($item['name']))
            ->unique('name')
            ->values()
            ->toArray();

        return $data ?? [];
    }

    public function getProgressBar(Request $request)
    {
        $year = $request->input('year', date('Y'));
        $month = $request->input('month');
        $anggaran = null;

        if (!empty($month)) {
            if (strlen($month) === 1) {
                $month = '0' . $month;
            }
            $monthYear = $year . '_' . $month;

            $anggaran = DB::table('anggaran_tjsl_backup')
                ->where('month_year', $monthYear)
                ->first();
        }

        // Fallback to main table if backup is empty or no month specified
        if (!$anggaran) {
            $mainAnggaran = DB::table('anggaran_tjsl')
                ->where('tahun', $year)
                ->first();
            
            if ($mainAnggaran) {
                $anggaran = (object)[
                    'total_alokasi' => $mainAnggaran->total_alokasi,
                    'total_realisasi' => $mainAnggaran->total_realisasi,
                    'updated_at' => $mainAnggaran->updated_at
                ];
            }
        }

        $data = [
            'year' => $year,
        ];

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
                'latestUpdate' => $anggaran && isset($anggaran->updated_at) ? \Carbon\Carbon::parse($anggaran->updated_at)->format('d F Y H:i') . ' WIB' : null,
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
                    'count' => null,
                ];
            }

            if ($detail->realisasi > 0) {
                $percentageRealisasi = $dataAnggaran->anggaranDetails->sum('realisasi') > 0 ? ($detail->realisasi / $dataAnggaran->anggaranDetails->sum('realisasi')) * 100 : 0;
                $jumlahKegiatan = Proposal::with('fpkk.termins')->where('tahun', $year)
                    ->where('tema_id', $detail->tema_id)
                    ->whereHas('fpkk.termins', function ($query) {
                        $query->whereNotNull('kwitansi');
                    })
                    ->count();
                $realisasi[] = [
                    'name' => $detail->tema?->tema ?? '',
                    'total' => round($percentageRealisasi, 2),
                    'total_nominal' => (int)$detail->realisasi,
                    'count' => $jumlahKegiatan,
                ];
            }

            if ($detail->komitmen > 0) {
                $percentageKomitmen = $dataAnggaran->anggaranDetails->sum('komitmen') > 0 ? ($detail->komitmen / $dataAnggaran->anggaranDetails->sum('komitmen')) * 100 : 0;
                $jumlahKegiatan = AssessmentTJSL::where('tahun_penyaluran', $year)
                    ->where('tema_id', $detail->tema_id)
                    ->count();

                $komitmen[] = [
                    'name' => $detail->tema?->tema ?? '',
                    'total' => round($percentageKomitmen, 2),
                    'total_nominal' => (int)$detail->komitmen,
                    'count' => $jumlahKegiatan,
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

    public function getPetaDetail(Request $request)
    {
        $names = $request->input('name');
        $year = $request->input('year');

        $datas = Proposal::with('assessment', 'maps', 'spmPum', 'fpkk.termins')
            ->whereHas('assessment', function ($query) use ($year) {
                $query->where('tahun_penyaluran', $year);
            })
            ->whereHas('spmPum')
            ->whereHas('maps', function ($query) use ($names) {
                $query->where('provinsi', 'like' , '%'.$names.'%');
            })
            ->get();

        // hitung total kabupaten/kota
        $totalKabupatenKota = $datas->flatMap(function ($proposal) use ($names, $year) {
            return $proposal->maps
                ->filter(fn($map) => $map->provinsi === $names)
                ->map(fn($map) => [
                    'kabupaten' => $map->kabupaten ?? $map->kota_kabupaten ?? null,
                ]);
        });

        // lembaga yang sudah selesai dan dapat di percaya
        $status = StatusTJSL::where('status', 'Selesai')->first()->id;
        $kriteria = KriteriaLembagaPenyalur::where('kriteria', 'Dapat Di Percaya')->first()->id;
        $lembagaPenerimaBantuan = LembagaPenerimaBantuan::where('provinsi', 'like' , '%'.$names.'%')
            ->where('status_id', $status)->where('kriteria_id', $kriteria)->count() ?? 0;

        $totalDanaBantuan = Proposal::with(['spmPum', 'fpkk.termins'])
            ->whereHas('maps', function ($query) use ($names) {
                $query->where('provinsi', 'like' , '%'.$names.'%');
            })
            ->where('tahun', $year)
            ->whereHas('spmPum')
            ->whereHas('fpkk.termins', function ($query) {
                $query->whereNotNull('kwitansi');
            })
            ->get()->sum(function ($item) {
                return $item->fpkk && $item->fpkk->termins
                    ? $item->fpkk->termins->whereNotNull('kwitansi')->sum('nominal')
                    : 0;
            });

        return [
            "wilayah" => $names,
            "wilayahId" => null,
            "totalKabupatenKota" => $totalKabupatenKota->unique('kabupaten')->count(),
            "totalLembaga" => $lembagaPenerimaBantuan,
            "jumlahDana" => number_format($totalDanaBantuan, 0, ',', '.')
        ];
    }

    public function getPetaDetailTable(Request $request)
    {
        $wilayah = $request->input('wilayah');
        $year = $request->input('year');

        $query = Proposal::query()
            ->join('assessment_tjsl', 'proposal_tjsl.id', '=', 'assessment_tjsl.proposal_id')
            ->join('stakeholder_tjsl', 'proposal_tjsl.stakeholder_id', '=', 'stakeholder_tjsl.id')
            ->leftJoin('lembaga_penerima_bantuan_tjsl', 'proposal_tjsl.lembaga_penerima_bantuan_id', '=', 'lembaga_penerima_bantuan_tjsl.id')
            ->leftJoin('wilayah_tjsl', 'proposal_tjsl.wilayah_id', '=', 'wilayah_tjsl.id')
            ->leftJoin('spm_pum_tjsl', 'proposal_tjsl.id', '=', 'spm_pum_tjsl.proposal_id')
            ->leftJoin('fpkk_tjsl', 'proposal_tjsl.id', '=', 'fpkk_tjsl.proposal_id')
            ->leftJoin('fpkk_termin_tjsl', 'fpkk_tjsl.id', '=', 'fpkk_termin_tjsl.fpkk_id')
            ->leftJoin('tema_tjsl', 'proposal_tjsl.tema_id', '=', 'tema_tjsl.id')
            ->whereHas('maps', function ($q) use ($wilayah) {
                $q->where('provinsi', $wilayah);
            })
            ->where('assessment_tjsl.tahun_penyaluran', $year)
            ->whereNotNull('fpkk_termin_tjsl.kwitansi')
            ->whereNotNull('spm_pum_tjsl.id') // Hanya yang memiliki spm_pum_tjsl
            ->select(
                'proposal_tjsl.no_proposal as no_proposal',
                'tema_tjsl.tema as sektor_bantuan',
                'proposal_tjsl.program_kegiatan',
            )->groupBy('proposal_tjsl.id', 'tema_tjsl.tema', 'proposal_tjsl.no_proposal', 'proposal_tjsl.program_kegiatan', 'proposal_tjsl.updated_at');

        // Sort by request if exist
        if ($request->has('sortColumn') && !empty($request->input('sortColumn'))) {
            $sortColumn = $request->input('sortColumn');
            $sortOrder = $request->input('sortOrder', 'asc');

            // Mapping allowed columns to prevent SQL injection
            $allowedSortColumns = [
                'no_proposal' => 'proposal_tjsl.no_proposal',
                'sektor_bantuan' => 'tema_tjsl.tema',
                'program_kegiatan' => 'proposal_tjsl.program_kegiatan',
            ];

            if (array_key_exists($sortColumn, $allowedSortColumns)) {
                $query->orderBy($allowedSortColumns[$sortColumn], $sortOrder);
            } else {
                // Default sort if column not allowed
                $query->orderBy('proposal_tjsl.updated_at', 'desc');
            }
        } else {
            $query->orderBy('proposal_tjsl.updated_at', 'desc');
        }

        $data = $query->paginate($request->get('per_page', 10));

        return [
            'data' => $data
        ];
    }
}
