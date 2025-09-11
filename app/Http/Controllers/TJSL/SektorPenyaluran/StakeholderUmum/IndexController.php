<?php

namespace App\Http\Controllers\TJSL\SektorPenyaluran\StakeholderUmum;

use App\Domain\TJSL\MasterData\Models\AnggaranDetailTjsl;
use App\Domain\TJSL\MasterData\Models\AnggaranTjsl;
use App\Domain\TJSL\MasterData\Models\AssessmentTJSL;
use App\Domain\TJSL\MasterData\Models\JenisStakeholder;
use App\Domain\TJSL\MasterData\Models\MemoPenyaluran;
use App\Domain\TJSL\MasterData\Models\Proposal;
use App\Domain\TJSL\MasterData\Models\Stakeholder;
use App\Domain\TJSL\MasterData\Models\StatusTJSL;
use App\Domain\TJSL\MasterData\Models\Tema;
use App\Domain\TJSL\MasterData\Models\Wilayah;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class IndexController extends Controller
{
    public function index()
    {
        $currentYear = date('Y');
        $jenisStakeholder = JenisStakeholder::select('id as value', 'nama as label')->get();

        return Inertia::render('TJSL/SektorPenyaluran/StakeholderUmum/Index', [
            'year' => $currentYear,
            'jenisStakeholder' => $jenisStakeholder
        ]);
    }

    public function getDataTotalBantuan(Request $request)
    {
        $jenisStakeholder = JenisStakeholder::all();
        $year = $request->tahun ?? null;
        $bantuan = [];

        // Calculate total bantuan for each stakeholder
        foreach ($jenisStakeholder as $key => $value) {
            $data = AssessmentTJSL::with('proposal.stakeholder', 'proposal.spmPum')
                ->whereHas('proposal.stakeholder', function ($query) use ($value) {
                    $query->where('jenis_stakeholder_id', $value->id);
                })
                ->whereHas('proposal.spmPum', function ($query) {
                    $query->whereHas('status', function ($query) {
                        $query->whereIn('status', ['Selesai', 'Diproses']);
                    });
                })
                ->where('tahun_penyaluran', $year)
                ->get()
                ->map(function ($group) {
                    if (!$group->proposal->fpkk || !$group->proposal->fpkk->termins) {
                        return null;
                    }
                    $totalNominal = $group->proposal->fpkk->termins->whereNotNull('kwitansi')->sum('nominal');
                    return [
                        'jumlah_bantuan' => $totalNominal,
                    ];
                })
                ->filter()
                ->values();

            $totalBantuan = $data->sum('jumlah_bantuan');
            if ($totalBantuan > 0) {
                $bantuan[] = [
                    'name' => $value->nama,
                    'total' => $totalBantuan,
                ];
            }
        }

        // Calculate total for percentage
        $grandTotal = collect($bantuan)->sum('total');
        $result = collect($bantuan)->map(function ($item) use ($grandTotal) {
            return [
                'name' => $item['name'],
                'y' => $grandTotal > 0 ? round(($item['total'] / $grandTotal) * 100, 2) : 0,
                'total' => $item['total'],
            ];
        })->values();

        return response()->json($result);
    }

    public function anggaranPerSektor(Request $request)
    {
        if (!$request->tahun) {
            return [];
        }

        // Get all sectors (tema) with their alokasi for the given year and stakeholder type
        $anggaranDetails = AnggaranDetailTjsl::with('tema')
            ->whereHas('anggaranTjsl', function ($query) use ($request) {
                $query->where('tahun', $request->tahun);
            })
            ->get();

        // Get all assessment data grouped by tema_id
        $assessmentData = AssessmentTJSL::with('proposal.stakeholder', 'proposal.spmPum')
            ->whereHas('proposal.stakeholder', function ($query) use ($request) {
                $query->where('jenis_stakeholder_id', $request->stakeholderType);
            })
            ->where('tahun_penyaluran', $request->tahun)
            ->get()
            ->groupBy('tema_id');

        $data = $anggaranDetails->map(function ($anggaran) use ($assessmentData) {
            $temaId = $anggaran->tema_id;
            $group = $assessmentData->get($temaId, collect());

            $komitment = 0;
            $realisasi = 0;
            foreach ($group as $item) {

                if ($item->memo_penyaluran_ke) {
                    $checkIfexists = MemoPenyaluran::where('penyaluran_ke', $item->memo_penyaluran_ke)->first();
                    if ($checkIfexists) {
                        $komitment += $item->jumlah_bantuan_disetujui;
                    }
                }
                if ($item->proposal->spmPum) {

                    $realisasi += $item->proposal->fpkk->termins->whereNotNull('kwitansi')->sum('nominal') ?? 0;
                }
            }

            return [
                'tema_id' => $temaId,
                'jenis_stakeholder' => $group->first()?->proposal->stakeholder->jenis_stakeholder->id ?? null,
                'tema_nama' => $anggaran->tema?->tema,
                'count' => $group->count(),
                'alokasi' => (int) $anggaran->alokasi,
                'komitment' => (int) $komitment,
                'realisasi' => (int) $realisasi
            ];
        })->values();

        if ($data) {
            $anggaran = [
                'category' => $data->pluck('tema_nama')->toArray(),
                'alokasi' => $data->pluck('alokasi')->toArray(),
                'komitment' => $data->pluck('komitment')->toArray(),
                'realisasi' => $data->pluck('realisasi')->toArray()
            ];
        }

        return $anggaran ?? [];
    }

    public function anggaranPenyebaranWilayah(Request $request)
    {
        $data = Proposal::with('spmPum', 'fpkk')
            ->whereHas('spmPum', function ($query) {
                $query->whereHas('status', function ($query) {
                    $query->whereIn('status', ['Selesai', 'Diproses']);
                });
            })
            ->whereHas('stakeholder', function ($query) use ($request) {
                $query->where('jenis_stakeholder_id', $request->stakeholderType);
            })
            ->whereBetween('tahun', [$request->startYear, $request->endYear])
            ->whereNull('deleted_at')
            ->get()
            ->groupBy('wilayah_id')->map(function ($group) {

                $total = 0;
                foreach ($group as $item) {
                    if (!$item->fpkk) {
                        continue;
                    }

                    $total += $item->fpkk->termins->whereNotNull('kwitansi')->sum('nominal');
                }

                return [
                    'name' => $group->first()->wilayah->nama,
                    'total' => $total,
                    'wilayah_id' => $group->first()->wilayah_id,
                    'stakeholder' => $group->first()->stakeholder->jenis_stakeholder->nama ?? ''
                ];
            })->values();

        $totalKeseluruhan = $data->sum('total');

        // Hitung persentase dari total keseluruhan
        $data = $data->map(function ($item) use ($totalKeseluruhan) {
            $item['y'] = $totalKeseluruhan > 0 ? round(($item['total'] / $totalKeseluruhan) * 100, 2) : 0;
            return $item;
        });

        return $data ?? [];
    }

    public function dataDetailWilayah(Request $request)
    {
        $jenisStakeholder = $request->input("stakeholderType", 1);
        $startYear = $request->input("startYear", date("Y"));
        $endYear = $request->input("endYear", date("Y") + 4);
        $wilayah_id = $request->input("wilayah", null);

        // Get data status 'Selesai' & 'Diproses'
        $status = ['Selesai', 'Diproses'];
        $status_id = StatusTJSL::whereIn('status', $status)->pluck('id');

        $query = AssessmentTJSL::query()
            ->join('proposal_tjsl', 'assessment_tjsl.proposal_id', '=', 'proposal_tjsl.id')
            ->join('stakeholder_tjsl', 'proposal_tjsl.stakeholder_id', '=', 'stakeholder_tjsl.id')
            ->leftJoin('lembaga_penerima_bantuan_tjsl', 'proposal_tjsl.lembaga_penerima_bantuan_id', '=', 'lembaga_penerima_bantuan_tjsl.id')
            ->leftJoin('wilayah_tjsl', 'proposal_tjsl.wilayah_id', '=', 'wilayah_tjsl.id')
            ->leftJoin('spm_pum_tjsl', 'proposal_tjsl.id', '=', 'spm_pum_tjsl.proposal_id')
            ->leftJoin('fpkk_tjsl', 'proposal_tjsl.id', '=', 'fpkk_tjsl.proposal_id')
            ->leftJoin('fpkk_termin_tjsl', 'fpkk_tjsl.id', '=', 'fpkk_termin_tjsl.fpkk_id')
            ->whereIn('spm_pum_tjsl.status_id', $status_id)
            ->where('proposal_tjsl.wilayah_id', $wilayah_id)
            ->where('stakeholder_tjsl.jenis_stakeholder_id', $jenisStakeholder)
            ->where('fpkk_termin_tjsl.kwitansi', '!=', null)
            ->whereBetween('assessment_tjsl.tahun_penyaluran', [$startYear, $endYear])
            ->select(
                'stakeholder_tjsl.nama_pengusul',
                'lembaga_penerima_bantuan_tjsl.nama as lembaga_penerima_bantuan',
                'proposal_tjsl.program_kegiatan',
                DB::raw('SUM(fpkk_termin_tjsl.nominal) as jumlah_anggaran')
            )
            ->groupBy('stakeholder_tjsl.jenis_stakeholder_id', 'stakeholder_tjsl.nama_pengusul', 'lembaga_penerima_bantuan_tjsl.nama', 'proposal_tjsl.program_kegiatan');

        $data = $query->paginate($request->get('per_page', 10));

        return [
            'data' => $data
        ];
    }
}
