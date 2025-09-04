<?php

namespace App\Http\Controllers\TJSL\SektorPenyaluran\StakeholderUmum;

use App\Domain\TJSL\MasterData\Models\AnggaranTjsl;
use App\Domain\TJSL\MasterData\Models\AssessmentTJSL;
use App\Domain\TJSL\MasterData\Models\JenisStakeholder;
use App\Domain\TJSL\MasterData\Models\MemoPenyaluran;
use App\Domain\TJSL\MasterData\Models\Proposal;
use App\Domain\TJSL\MasterData\Models\Stakeholder;
use App\Domain\TJSL\MasterData\Models\Tema;
use App\Domain\TJSL\MasterData\Models\Wilayah;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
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
        $dataBantuanTJSLperStakeholder = Stakeholder::all();
        $year = $request->tahun ?? null;

        $data = [];
        foreach ($dataBantuanTJSLperStakeholder as $stakeholder) {
            $data = array_merge($data, $stakeholder->dataBantuanStakeholer($year));
        }

        $groupedData = [];
        $totalKeseluruhan = array_sum(array_column($data, 'termins_jumlah_sum'));

        foreach ($data as $item) {
            $nama = $item['nama'];
            $jumlah = $item['termins_jumlah_sum'] ?? 0;
            if (!isset($groupedData[$nama])) {
                $groupedData[$nama] = [
                    'name' => $nama,
                    'total' => 0,
                    'y' => 0,
                ];
            }
            $groupedData[$nama]['total'] += $jumlah;
        }

        // Hitung persentasi
        foreach ($groupedData as $nama => &$value) {
            $value['y'] = $totalKeseluruhan > 0 ? round(($value['total'] / $totalKeseluruhan) * 100, 2) : 0;
        }
        unset($value);

        return $groupedData ? array_values($groupedData) : [];
    }

    public function anggaranPerSektor(Request $request)
    {
        if (!$request->tahun) {
            return [];
        }

        $data = AssessmentTJSL::with('proposal.stakeholder', 'proposal.spmPum')
            ->whereHas('proposal.stakeholder', function ($query) {
                $query->where('jenis_stakeholder_id', request()->stakeholderType);
            })
            ->where('tahun_penyaluran', $request->tahun)->get()
            ->groupBy('tema_id')
            ->map(function ($group, $temaId) {
                $anggaran = AnggaranTjsl::whereHas('anggaranDetails', function ($query) use ($temaId) {
                    $query->where('tema_id', $temaId);
                })->where('tahun', $group->first()->tahun_penyaluran)->first()->anggaranDetails->first()->alokasi ?? 0;
                $komintment = 0;
                $realisasi = 0;
                foreach ($group as $item) {
                    if ($item->memo_penyaluran_ke) {
                        $checkIfexists = MemoPenyaluran::where('penyaluran_ke', $item->memo_penyaluran_ke)->first();
                        if ($checkIfexists) {
                            $komintment += $item->jumlah_bantuan_disetujui;
                        }
                    }

                    if ($item->proposal->spmPum) {
                        $realisasi += $item->jumlah_bantuan_disetujui;
                    }
                }

                // check spmPum
                return [
                    'tema_id' => $temaId,
                    'jenis_stakeholder' => $group->first()->proposal->stakeholder->jenis_stakeholder->id,
                    'tema_nama' => Tema::find($temaId)?->tema,
                    'count' => $group->count(),
                    'alokasi' => (int)$anggaran,
                    'komitment' => (int)$komintment,
                    'realisasi' => (int)$realisasi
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
        $data = Proposal::with('spmPum')
            ->whereHas('spmPum', function ($query) {
                $query->whereHas('status', function ($query) {
                    $query->where('status', 'selesai');
                });
            })
            ->whereHas('stakeholder', function ($query) use ($request) {
                $query->where('jenis_stakeholder_id', $request->stakeholderType);
            })
            ->whereBetween('tahun', [$request->startYear, $request->endYear])
            ->get()
            ->groupBy('wilayah_id')->map(function ($group) {
                return [
                    'name' => $group->first()->wilayah->nama,
                    'total' => $group->sum('jumlah_bantuan'),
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
}
