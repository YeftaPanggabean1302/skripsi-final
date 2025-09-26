<?php

namespace App\Http\Controllers\TJSL\RekapPenyaluran\LembagaPenerimaBantuan;

use App\Domain\TJSL\LogHistory\Traits\LogHistoryTjslTraits;
use App\Domain\TJSL\MasterData\Models\AssessmentTJSL;
use App\Domain\TJSL\MasterData\Models\BastTjsl;
use App\Domain\TJSL\MasterData\Models\FPKK;
use App\Domain\TJSL\MasterData\Models\FSA;
use App\Domain\TJSL\MasterData\Models\KriteriaLembagaPenyalur;
use App\Domain\TJSL\MasterData\Models\LembagaPenerimaBantuan;
use App\Domain\TJSL\MasterData\Models\PksTjsl;
use App\Domain\TJSL\MasterData\Models\Proposal;
use App\Domain\TJSL\MasterData\Models\Sdgs;
use App\Domain\TJSL\MasterData\Models\Spm_Pum;
use App\Domain\TJSL\MasterData\Models\SuratPernyataan;
use App\Http\Controllers\Controller;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class IndexController extends Controller
{
    use LogHistoryTjslTraits;

    public function index()
    {
        return Inertia::render('TJSL/LembagaPenerimaBantuan/Index');
    }

    public function listView(Request $request)
    {
        $query = LembagaPenerimaBantuan::query()
            ->select(
                'lembaga_penerima_bantuan_tjsl.id',
                'lembaga_penerima_bantuan_tjsl.nama as lembaga_penerima_bantuan',
                'lembaga_penerima_bantuan_tjsl.alamat',
                'lembaga_penerima_bantuan_tjsl.npwp',
                'lembaga_penerima_bantuan_tjsl.nib',
                'lembaga_penerima_bantuan_tjsl.nama_pic',
                DB::raw("COALESCE(kriteria.kriteria, '-') as kriteria"),
                DB::raw("COUNT(proposal_tjsl.id) as jumlah_kegiatan"),
                DB::raw("SUM(at.jumlah_bantuan_disetujui) as total_bantuan"),
                'st.status as status',
            )
            ->leftJoin('kriteria_lembaga_penyalur_tjsl as kriteria', 'lembaga_penerima_bantuan_tjsl.kriteria_id', '=', 'kriteria.id')
            ->leftJoin('proposal_tjsl', 'lembaga_penerima_bantuan_tjsl.id', '=', 'proposal_tjsl.lembaga_penerima_bantuan_id')
            ->leftJoin('assessment_tjsl as at', 'proposal_tjsl.id', '=', 'at.proposal_id')
            ->leftJoin('status_tjsl as st', 'lembaga_penerima_bantuan_tjsl.status_id', '=', 'st.id')
            ->where('st.status', '!=', 'Diproses')
            ->groupBy(
                'lembaga_penerima_bantuan_tjsl.id',
                'lembaga_penerima_bantuan_tjsl.nama',
                'lembaga_penerima_bantuan_tjsl.alamat',
                'lembaga_penerima_bantuan_tjsl.npwp',
                'lembaga_penerima_bantuan_tjsl.nib',
                'lembaga_penerima_bantuan_tjsl.nama_pic',
                'kriteria.kriteria',
                'lembaga_penerima_bantuan_tjsl.updated_at',
                'st.status'
            );

        // Optional: Search filter
        if ($request->has('search') && !empty($request->input("search"))) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('lembaga_penerima_bantuan_tjsl.nama', 'like', "%$search%")
                    ->orWhere('lembaga_penerima_bantuan_tjsl.alamat', 'like', "%$search%")
                    ->orWhere('lembaga_penerima_bantuan_tjsl.npwp', 'like', "%$search%")
                    ->orWhere('lembaga_penerima_bantuan_tjsl.nib', 'like', "%$search%")
                    ->orWhere('lembaga_penerima_bantuan_tjsl.nama_pic', 'like', "%$search%")
                    ->orWhere('kriteria.kriteria', 'like', "%$search%");
            });
        }

        // Filter by status lembaga if provided
        if ($request->has('status_lembaga') && !empty($request->input('status_lembaga'))) {
            $query->where('kriteria_id', $request->input('status_lembaga'));
        }

        // Optional: Sort
        if ($request->has('sortColumn') && $request->has('sortOrder')) {
            $query->orderBy($request->input('sortColumn'), $request->input('sortOrder'));
        } else {
            $query->orderBy('lembaga_penerima_bantuan_tjsl.updated_at', 'desc');
        }

        return [
            'data' => $query->paginate($request->get('per_page', 10))
        ];
    }

    public function detailView($id)
    {
        if (empty($id)) :
            return redirect()->route("tjsl.lembaga-penerima_bantuan.index");
        endif;

        $details = LembagaPenerimaBantuan::with('wilayah', 'status', 'kriteriaLembagaPenyalur', 'proposal')
            ->where('id', $id)
            ->first();

        $statuses = KriteriaLembagaPenyalur::get(['id as value', 'kriteria as label'])->toArray();

        if (empty($details)) :
            return redirect()->route("tjsl.lembaga-penerima_bantuan.index");
        endif;

        // Create logs
        $this->auditCustomLog(LembagaPenerimaBantuan::class, "Open Detail Tab", $id);

        return Inertia::render("TJSL/LembagaPenerimaBantuan/Detail", [
            "details" => $details,
            "statuses" => $statuses
        ]);
    }

    public function detailListView(Request $request, $id)
    {
        $query = Proposal::query()
            ->select(
                'proposal_tjsl.id',
                'proposal_tjsl.tahun as tahun_penyaluran',
                'proposal_tjsl.no_proposal as nomor_proposal',
                'wilayah_tjsl.nama as wilayah_penyaluran',
                'at.jumlah_bantuan_disetujui as nominal_bantuan_disetujui',
                'sektor_tsjl.tema as sektor',
                'proposal_tjsl.program_kegiatan as program_kegiatan',
                'st.status as status',
            )
            ->leftJoin('assessment_tjsl as at', 'proposal_tjsl.id', '=', 'at.proposal_id')
            ->leftJoin('tema_tjsl as sektor_tsjl', 'proposal_tjsl.tema_id', '=', 'sektor_tsjl.id')
            ->leftJoin('wilayah_tjsl', 'proposal_tjsl.wilayah_id', '=', 'wilayah_tjsl.id')
            ->leftJoin('status_tjsl as st', 'proposal_tjsl.status_proposal_id', '=', 'st.id')
            ->where('proposal_tjsl.lembaga_penerima_bantuan_id', $id)
            ->where('st.status', '!=', 'Draft');

        // Optional: Sort
        if ($request->has('sortColumn') && $request->has('sortOrder')) {
            $query->orderBy($request->input('sortColumn'), $request->input('sortOrder'));
        } else {
            $query->orderBy('proposal_tjsl.updated_at', 'desc');
        }

        return [
            'data' => $query->paginate($request->get('per_page', 10))
        ];
    }

    public function detailProgressView(Request $request)
    {
        $id = $request->get('id');
        $data = [];

        if ($request->input('className') === 'fsa') {
            $data = FSA::with(['proposal.lembagaPenerimaBantuan', 'proposal.tema', 'users', 'status'])
                ->where("id", $id)->first();
        }

        if ($request->input('className') === 'assessment') {
            $data = AssessmentTJSL::with([
                'proposal.lembagaPenerimaBantuan',
                'tema',
                'status',
                'users'
            ])->where("id", $id)->first();

            if ($data) {
                $sdgs = Sdgs::select('id', 'nama', 'images')->get()->map(function ($item) {
                    $images = json_decode($item->images, true);
                    $item->image_url = is_array($images) && count($images) > 0
                        ? url('/storage/uploads/sdgs/' . (is_array($images[0]) ? ($images[0][0] ?? '') : $images[0]))
                        : asset('sdgs/notfound.png');
                    return $item;
                });


                $sdgs_ids = [];
                if (!empty($data->sdgs)) {
                    $decoded = json_decode($data->sdgs, true);
                    if (is_array($decoded)) {
                        $sdgs_ids = $decoded;
                    } elseif (!empty($decoded)) {
                        $sdgs_ids = [$decoded];
                    }
                }
                $data->sdgs_ids = $sdgs_ids;
                $data->sdgs = $sdgs->whereIn('id', $sdgs_ids)->toArray();
            }
        }

        if ($request->input('className') === 'surat-pernyataan') {
            $data = SuratPernyataan::with([
                'proposal.lembagaPenerimaBantuan',
                'proposal.assessment',
                'status',
                'users'
            ])->where("id", $id)->first();

            if ($data) {
                $dokuments = [];
                if (!empty($data->dokument)) {
                    $decoded = json_decode($data->dokument, true);
                    if (is_array($decoded)) {
                        $dokuments = $decoded;
                    } elseif (!empty($decoded)) {
                        $dokuments = [$decoded];
                    }
                }
                $data->dokuments = $dokuments;
            }
        }

        if ($request->input('className') === 'pks') {

            $data = PksTjsl::with([
                'suratPernyataan',
                'suratPernyataan.proposal',
                'suratPernyataan.proposal.lembagaPenerimaBantuan',
                'suratPernyataan.status',
                'suratPernyataan.users',
                'suratPernyataan.proposal.assessment',
                'suratPernyataan.proposal.assessment.tema',
                'status'
            ])->find($id);

            if ($data) {
                $data->nama_file_assessment = optional($data->suratPernyataan->proposal->assessment)->nama_file ?? '-';
                $data->file_legal_review = $data->file_legal_review ? json_decode($data->file_legal_review) : [];
                $data->file_pks = $data->file_pks ? json_decode($data->file_pks) : [];
            } else {
                $data = [
                    "id" => null,
                ];
            }
        }

        if ($request->input('className') === 'fpkk') {
            $fpkk = FPKK::with([
                'proposal.lembagaPenerimaBantuan',
                'proposal.assessment.users',
                'status',
                'usersPic',
                'termins', // <-- add this to eager load termin details
            ])->findOrFail($id);

            // Prepare detail data for frontend
            if ($fpkk) {

                // Prepare termin detail data for TableDetail
                $termin_detail = [];
                if ($fpkk->termins && $fpkk->termins->count() > 0) {
                    $termin_detail = $fpkk->termins->map(function ($item, $idx) {
                        // Convert tanggal (Y-m-d) to Y-m for frontend
                        $monthYear = '';
                        if (!empty($item->tanggal)) {
                            $dt = \Carbon\Carbon::parse($item->tanggal);
                            $monthYear = $dt->format('Y-m');
                        }
                        return [
                            'id' => $idx + 1,
                            'tanggal_termin' => $monthYear,
                            'nominal' => $item->nominal,
                        ];
                    })->toArray();
                }

                $data = [
                    'id' => $fpkk->id,
                    'tahun' => optional($fpkk->proposal)->tahun ?? '-',
                    'no_proposal' => optional($fpkk->proposal)->no_proposal ?? '-',
                    'nama_file_assessment' => optional($fpkk->proposal->assessment)->nama_file ?? '-',
                    'nama_lembaga' => optional($fpkk->proposal->lembagaPenerimaBantuan)->nama ?? '-',
                    'nilai_pencairan' => optional($fpkk->proposal->assessment)->jumlah_bantuan_disetujui ?? '-',
                    'termin' => optional($fpkk->proposal->assessment)->termin_pencairan ?? '-',
                    'nomor_fpkk' => $fpkk->nomor_fpkk,
                    'tanggal_fpkk' => $fpkk->tanggal ? \Carbon\Carbon::parse($fpkk->tanggal)->format('d-m-Y') : '-',
                    'nama_kegiatan' => $fpkk->nama_kegiatan,
                    'pic_pt_smi' => optional($fpkk->usersPic)->name ?? '-',
                    'file_fpkk' => implode(', ', json_decode($fpkk->dokument, true)) ?? "-",
                    'status' => optional($fpkk->status)->status ?? '-',
                    'termin_detail' => $termin_detail
                ];
            }
        }

        if ($request->input('className') === 'spm-pum') {
            $spm_pum = Spm_Pum::with([
                'proposal',
                'proposal.fpkk.termins',
                'proposal.assessment',
                'proposal.assessment.users',
                'proposal.tema',
                'status',
                'usersPic',
            ])->findOrFail($id);

            // Prepare detail data for frontend
            if ($spm_pum) {
                // Prepare termin detail data for TableDetail
                $termin_detail = [];
                if (
                    $spm_pum->proposal &&
                    $spm_pum->proposal->fpkk &&
                    $spm_pum->proposal->fpkk->termins &&
                    $spm_pum->proposal->fpkk->termins->count() > 0
                ) {
                    $termin_detail = $spm_pum->proposal->fpkk->termins->map(function ($item, $idx) {
                        return [
                            'id' => $idx + 1,
                            'tanggal_termin' => $item->tanggal,
                            'nominal' => $item->nominal,
                            'kwitansi' => $item->kwitansi,
                            'invoice' => $item->invoice ?? null,
                        ];
                    })->toArray();
                }

                $data = [
                    'id' => $spm_pum->id,
                    'tahun' => optional($spm_pum->proposal)->tahun ?? '-',
                    'no_proposal' => optional($spm_pum->proposal)->no_proposal ?? '-',
                    'nama_file_assessment' => optional($spm_pum->proposal->assessment)->nama_file ?? '-',
                    'nilai_pencairan' => optional($spm_pum->proposal->assessment)->jumlah_bantuan_disetujui ?? '-',
                    'termin' => optional($spm_pum->proposal->assessment)->termin_pencairan ?? '-',
                    'sektor_tjsl' => optional($spm_pum->proposal->tema)->tema ?? '-',
                    'program_kegiatan' => $spm_pum->proposal->program_kegiatan ?? '-',
                    'pic_pt_smi' => optional($spm_pum->usersPic)->name ?? '-',
                    'status' => optional($spm_pum->status)->status ?? '-',
                    'termin_detail' => $termin_detail
                ];
            }
        }

        if ($request->input('className') === 'bast') {
            $data = BastTjsl::with([
                'proposal.lembagaPenerimaBantuan',
                'proposal.assessment.tema',
                'status',
                'users'
            ])->where("id", $id)->first();

            if ($data) {
                $dokuments = [];
                if (!empty($data->dokument)) {
                    $decoded = json_decode($data->dokument, true);
                    if (is_array($decoded)) {
                        $dokuments = $decoded;
                    } elseif (!empty($decoded)) {
                        $dokuments = [$decoded];
                    }
                }
                $data->dokuments = $dokuments;
                $data->nama_file_assessment = $data->proposal->assessment->nama_file ?? '-';
            }
        }

        return $data ?? [];
    }

    public function getProgressDokumentasiPenyaluran(Request $request, $id)
    {
        if (empty($id)) :
            return redirect()->route("tjsl.lembaga-penerima_bantuan.index");
        endif;

        $proposal = Proposal::with(
            'fsaOne.surveyOne',
            'assessment',
            'suratPernyataan.perjanjianKerjaSama',
            'fpkk',
            'spmPum',
            'bast'
        )
            ->where('id', $id)
            ->first();

        $data = [];
        $steps = [];
        $progress = 0;
        $needPks = 0;
        $statusPks = 'pending';
        $dokumentsPks = null;

        if ($proposal) {

            // Need to check if need PKS or not!
            $needPks = $proposal->suratPernyataan?->pks == "1" ? true : false;

            if (!$needPks && $proposal->suratPernyataan && $proposal->suratPernyataan->status->status == "Selesai") :
                $statusPks = 'completed';
                $dokumentsPks = null;
            else :
                $statusPks = $proposal->suratPernyataan && $proposal->suratPernyataan->perjanjianKerjaSama ? 'completed' : 'pending';
                $dokumentsPks = $proposal->suratPernyataan && $proposal->suratPernyataan->perjanjianKerjaSama ? $proposal->suratPernyataan->perjanjianKerjaSama->dokument : null;
            endif;

            $steps = [
                'fsa' => [
                    'label' => 'FSA',
                    'status' => $proposal->fsaOne ? 'completed' : 'pending',
                    'dokument' => $proposal->fsaOne ? $proposal->fsaOne->dokument : null,
                    'updated_at' => $proposal->fsaOne ? $proposal->fsaOne->updated_at : null,
                    'status_dokument' => $proposal->fsaOne ? $proposal->fsaOne->status->status . " FSA" : 'Draft FSA',
                ],
                // 'survey' => [
                //     'label' => 'Survey',
                //     'status' => $proposal->fsaOne && $proposal->fsaOne->surveyOne ? 'completed' : 'pending',
                //     'dokument' => $proposal->fsaOne && $proposal->fsaOne->surveyOne ? $proposal->fsaOne->surveyOne->dokument : null,
                // ],
                'assessment' => [
                    'label' => 'Assessment',
                    'status' => $proposal->assessment ? 'completed' : 'pending',
                    'dokument' => $proposal->assessment ? $proposal->assessment->dokument : null,
                    'updated_at' => $proposal->assessment ? $proposal->assessment->updated_at : null,
                    'status_dokument' => $proposal->assessment ? $proposal->assessment->status->status . " Assessment" : 'Draft Assessment',
                ],
                'suratPernyataan' => [
                    'label' => 'Surat Pernyataan',
                    'status' => $proposal->suratPernyataan ? 'completed' : 'pending',
                    'dokument' => $proposal->suratPernyataan ? $proposal->suratPernyataan->dokument : null,
                    'updated_at' => $proposal->suratPernyataan ? $proposal->suratPernyataan->updated_at : null,
                    'status_dokument' => $proposal->suratPernyataan ? $proposal->suratPernyataan->status->status . " Surat Pernyataan" : 'Draft Surat Pernyataan',
                ],
                'pks' => [
                    'label' => 'PKS',
                    'status' => $statusPks,
                    'dokument' => $dokumentsPks,
                    'updated_at' => $proposal->suratPernyataan ? $proposal->suratPernyataan->updated_at : null,
                    'status_dokument' => (
                        $proposal->suratPernyataan?->perjanjianKerjaSama
                        ? $proposal->suratPernyataan->perjanjianKerjaSama->status->status . " PKS"
                        : ($proposal->suratPernyataan?->pks == 0 ? 'Tanpa PKS' : 'Draft PKS')
                    ),
                ],
                'fpkk' => [
                    'label' => 'FPKK',
                    'status' => $proposal->fpkk ? 'completed' : 'pending',
                    'dokument' => $proposal->fpkk ? $proposal->fpkk->dokument : null,
                    'updated_at' => $proposal->fpkk ? $proposal->fpkk->updated_at : null,
                    'status_dokument' => $proposal->fpkk ? $proposal->fpkk->status->status . " FPKK" : 'Draft FPKK',
                ],
                'spmPum' => [
                    'label' => 'SPM PUM',
                    'status' => $proposal->spmPum ? 'completed' : 'pending',
                    'dokument' => $proposal->spmPum && $proposal->spmPum->termins
                        ? collect($proposal->spmPum->termins)->pluck('kwitansi')->all()
                        : null,
                    'updated_at' => $proposal->spmPum ? $proposal->spmPum->updated_at : null,
                    'status_dokument' => $proposal->spmPum ? $proposal->spmPum->status->status . " SPM/PUM" : 'Draft SPM/PUM',
                ],
                'bast' => [
                    'label' => 'BAST',
                    'status' => $proposal->bast ? 'completed' : 'pending',
                    'dokument' => $proposal->bast ? $proposal->bast->dokument : null,
                    'updated_at' => $proposal->bast ? $proposal->bast->updated_at : null,
                    'status_dokument' => $proposal->bast ? $proposal->bast->status->status . " BAST" : 'Draft BAST',
                ],
            ];

            // Calculate progress percentage 100%
            $completedSteps = array_filter($steps, function ($step) {
                return $step['status'] === 'completed';
            });

            // Get Latest step that the dokument is not empty
            $lastStep = null;
            foreach (array_reverse($steps) as $step) {
                if ($step['status'] == "completed") {
                    $lastStep = $step;
                    break;
                }
            }

            $progress = count($completedSteps) / count($steps) * 100;

            $data = [
                'tanggal_mulai' => Carbon::parse($proposal->tanggal_proposal)->translatedFormat('d F Y'),
                'update_terakhir' => $lastStep ? Carbon::parse($lastStep['updated_at'])->translatedFormat('d F Y') : "-",
                'tahapan_terkini' => $lastStep ? $lastStep['label'] : "-",
                'status_terkini' => $lastStep ? $lastStep['status_dokument'] : null,
                'steps' => $steps,
                'progress' => $progress,
                'dokument' => $lastStep ? $lastStep['dokument'] : null,
                'steps_all' => $proposal->getStepProgressDokumentasiPenyaluran(),
                'needPks' => $needPks
            ];

            return $data ?? [];
        } else {
            return redirect()->route("tjsl.lembaga-penerima_bantuan.index")->with('error', 'Proposal not found!');
        }
    }
}
