<?php

namespace App\Http\Controllers\TJSL\Assessment;

use App\Domain\TJSL\LogHistory\Traits\LogHistoryTjslTraits;
use App\Domain\TJSL\MasterData\Models\AssessmentTJSL;
use App\Domain\TJSL\LogHistory\Models\LogHistoryTjsl;
use App\Domain\TJSL\MasterData\Models\Proposal;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;
use App\Domain\TJSL\MasterData\Models\Sdgs;
use Carbon\Carbon;
use App\Domain\IAM\Models\User;
use App\Domain\TJSL\MasterData\Models\AnggaranTjsl;
use App\Domain\TJSL\MasterData\Models\FSA;
use App\Domain\TJSL\MasterData\Models\MemoPayung;
use App\Domain\TJSL\MasterData\Models\MemoPenyaluran;
use App\Domain\TJSL\MasterData\Models\StatusTJSL;
use App\Domain\TJSL\MasterData\Models\Tema;
use App\Services\NotificationService;
use App\Services\TJSL\ChangePICNotification;
use ZipArchive;
use Illuminate\Support\Facades\File;
use Illuminate\Http\Request;
use Inertia\Inertia;
use PDO;

class IndexController extends Controller
{
    use LogHistoryTjslTraits;

    public function index(Request $request)
    {
        return Inertia::render('TJSL/MasterData/Assessment/Index', [
            'active' => 'assessment',
        ]);
    }

    public function list(Request $request)
    {
        $curUser = Auth::user();
        $user = Auth::user();
        $curUser = Auth::user();
        // Always ensure $permission is a collection
        $permission = collect();
        if (!empty($curUser) && !empty($curUser->role) && !empty($curUser->role->permissions)) {
            $permission = $curUser->role->permissions->pluck('key');
        }

        $query = DB::table('assessment_tjsl as assessment')
            ->leftJoin('proposal_tjsl as proposal', 'assessment.proposal_id', '=', 'proposal.id')
            ->leftJoin('lembaga_penerima_bantuan_tjsl as lembaga', 'proposal.lembaga_penerima_bantuan_id', '=', 'lembaga.id')
            ->leftJoin('tema_tjsl as t', 'proposal.tema_id', '=', 't.id')
            ->leftJoin('status_tjsl as st', 'assessment.status_id', '=', 'st.id')
            ->leftJoin('users as pic_smi', 'assessment.users_pic_id', '=', 'pic_smi.id')
            ->select(
                'assessment.id',
                'assessment.tanggal_assessment',
                'assessment.jumlah_bantuan_disetujui',
                'proposal.tahun',
                'proposal.no_proposal as nomor_proposal',
                'proposal.jumlah_bantuan as jumlah_bantuan_diajukan',
                'lembaga.nama as nama_lembaga_penerima_bantuan',
                'pic_smi.name as pic_pt_smi',
                'st.status as status',
            )
            ->whereNull('assessment.deleted_at');
        if (!$permission->contains('tjsl-assessment-change-pic')) {
            $query->where('assessment.users_pic_id', $curUser->id);
        }

        if ($request->has('search') && !empty($request->input("search"))) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('proposal.tahun', 'like', '%' . $search . '%')
                    ->orWhere('proposal.no_proposal', 'like', '%' . $search . '%')
                    ->orWhere('lembaga.nama', 'like', '%' . $search . '%')
                    ->orWhere('proposal.jumlah_bantuan', 'like', '%' . $search . '%')
                    ->orWhere('assessment.jumlah_bantuan_disetujui', 'like', '%' . $search . '%')
                    ->orWhere(DB::raw("FORMAT(assessment.tanggal_assessment, 'dd/MM/yyyy')"), 'like', "%$search%")
                    ->orWhere('pic_smi.name', 'like', '%' . $search . '%');
            });
        }
        // Filter by PIC
        if ($request->has('pic') && !empty($request->input('pic'))) {
            $query->where('assessment.users_pic_id', $request->input('pic'));
        }
        // Filter by year if provided
        if ($request->has('year') && !empty($request->input('year'))) {
            $query->where('proposal.tahun', $request->input('year'));
        }
        if ($request->has('status') && !empty($request->input('status'))) {
            $query->where('st.status', $request->input('status'));
        }

        // Sort by request if exist
        if ($request->has('sortColumn') && !empty($request->input('sortColumn'))) {
            $query->orderBy($request->input('sortColumn'), $request->input("sortOrder"));
        } else {
            $query->orderBy('assessment.updated_at', "DESC");
        }
        $data = $query->paginate($request->get('per_page', 10));
        return [
            'data' => $data
        ];
    }

    public function create()
    {
        $curUser = Auth::user();
        $penyaluranList = [];

        $proposals = Proposal::whereNull('proposal_tjsl.deleted_at')
            ->where('status_proposal_id', 5)
            ->whereNotExists(function ($query) {
                $query->select(DB::raw(1))
                    ->from('assessment_tjsl')
                    ->whereRaw('assessment_tjsl.proposal_id = proposal_tjsl.id')
                    ->whereNull('assessment_tjsl.deleted_at');
            })
            ->whereExists(function ($query) use ($curUser) {
                $query->select(DB::raw(1))
                    ->from('form_survey_awal_tjsl')
                    ->whereRaw('form_survey_awal_tjsl.proposal_id = proposal_tjsl.id')
                    ->whereNull('form_survey_awal_tjsl.deleted_at')
                    ->where('form_survey_awal_tjsl.status_id', 4)
                    ->where('form_survey_awal_tjsl.users_pic_id', $curUser->id);
            })
            ->leftJoin('lembaga_penerima_bantuan_tjsl', 'proposal_tjsl.lembaga_penerima_bantuan_id', '=', 'lembaga_penerima_bantuan_tjsl.id')
            ->select('proposal_tjsl.id', 'proposal_tjsl.no_proposal', 'lembaga_penerima_bantuan_tjsl.nama as nama_lembaga')
            ->get();

        $dataProposals = $proposals->map(function ($value) {
            return [
                "id" => $value->id,
                // Gabungkan nomor proposal dan nama lembaga
                "no_proposal" => $value->no_proposal . ' - ' . ($value->nama_lembaga ?? ''),
            ];
        });

        // Get Status_id aktif
        $status_tema = StatusTJSL::where('status', 'Aktif')->first();

        $sektors = Tema::select('id', 'tema')
            ->where("status_id", $status_tema->id)
            ->get();

        $sdgs = DB::table('sdgs_tjsl')
            ->whereNull('deleted_at')
            // ->where('status_id', $status->id) // Only active SDGs
            ->select('id', 'nama', 'images')
            ->get()
            ->map(function ($item) {
                $images = json_decode($item->images, true);
                $filename = null;
                if (is_array($images) && count($images) > 0) {
                    $filename = is_array($images[0]) ? ($images[0][0] ?? null) : $images[0];
                }
                $item->image_url = $filename
                    ? url('/storage/uploads/sdgs/' . $filename)
                    : asset('sdgs/notfound.png');
                return $item;
            });

        // Tahun Penyaluran List
        $tahunPenyaluranList = [
            [
                "value" => date('Y'),
                "label" => date('Y'),
            ],
            [
                "value" => date('Y', strtotime('+1 year')),
                "label" => date('Y', strtotime('+1 year')),
            ]
        ];

        // Get MemoPayung on current Year
        $memoPayung = MemoPayung::where('tahun', date('Y'))->first();

        $penyaluranList = MemoPenyaluran::where('memo_payung_id', $memoPayung?->id)->pluck('penyaluran_ke')->toArray();

        return Inertia::render('TJSL/MasterData/Assessment/Create', [
            "proposals" => $dataProposals,
            "sektor_tjsl" => $sektors,
            "sdgs_tjsl" => $sdgs,
            "tahun_penyaluran" => $tahunPenyaluranList,
            "penyaluran_done" => $penyaluranList
        ]);
    }

    public function store(Request $request)
    {
        $formData   = $request->input('form');
        $fileData   = $request->file('form.dokument');
        $proposal   = $formData['proposal_id'] ?? null;
        $status     = $request->input("status");
        $curUser    = Auth::user();

        if (!empty($fileData)) {
            $fileNames = [];
            if (is_array($fileData)) {
                foreach ($fileData as $file) {
                    $newFileName = fileUploadNameUnix($file->getClientOriginalName());
                    $fileNames[] = $newFileName;
                    $file->storeAs('tjsl/uploads/assessment', $newFileName, 'public');
                }
            } else {
                $newFileName = fileUploadNameUnix($fileData->getClientOriginalName());
                $fileNames[] = $newFileName;
                $fileData->storeAs('tjsl/uploads/assessment', $newFileName, 'public');
            }
        }

        $status_tjsl = DB::table('status_tjsl')->where('status', $status)->first();
        if ($status_tjsl) {
            $status_id = $status_tjsl->id;
        } else {
            return redirect()->route("tjsl.assessment.index")->with('error', 'Status not found!');
        }

        $proposal_tjsl = Proposal::where('id', $proposal)->first();

        if ($proposal_tjsl) {
            $proposal_id = $proposal_tjsl->id;
            $jumlah_bantuan_diajukan = $proposal_tjsl->jumlah_bantuan;
            // Ambil users_pic_id dari survey_tjsl terkait proposal
            $survey = FSA::where('proposal_id', $proposal_id)
                ->whereNull('deleted_at')
                ->where('status_id', 4) // Status survey awal
                ->orderByDesc('id')
                ->first();

            $users_pic_id = $survey ? $survey->users_pic_id : null;
        } else {
            return redirect()->route("tjsl.assessment.index")->with('error', 'nomor proposal not found!');
        }

        $sdgsValue = [];
        if (isset($formData['sdgs'])) {
            if (is_array($formData['sdgs'])) {
                $sdgsValue = $formData['sdgs'];
            } else {
                $sdgsValue = [$formData['sdgs']];
            }
        }

        $save_data = [
            'proposal_id'                => $proposal_id,
            'users_pic_id'               => $users_pic_id,
            'tanggal_assessment'         => !empty($formData["tanggal_assessment"])
                ? Carbon::parse($formData["tanggal_assessment"])->format('Y-m-d')
                : null,
            'tahun_penyaluran'           => $formData["tahun_penyaluran"] ?? "",
            'tema_id'                    => is_array($formData['tema']) ? $formData['tema']['id'] : $formData['tema'],
            'termin_pencairan'           => $formData['termin_pencairan'],
            'memo_penyaluran_ke'         => $formData['memo_penyaluran_ke'],
            'nama_file'                  => $formData['nama_file_assessment'] ?? '',
            'jumlah_bantuan_disetujui'   => is_string($formData['jumlah_bantuan_disetujui'])
                ? (float)str_replace('.', '', $formData['jumlah_bantuan_disetujui'])
                : $formData['jumlah_bantuan_disetujui'],
            'dokument'                   => json_encode($fileNames ?? []),
            'created_by'                 => $curUser->id,
            'updated_by'                 => $curUser->id,
            'created_at'                 => Carbon::now(),
            'updated_at'                 => Carbon::now(),
            'status_id'                  => $status_id,
            'sdgs'                       => json_encode($sdgsValue),
        ];

        // Calcullate sisa_anggaran_alokasi
        $anggaranSektor = AnggaranTjsl::where('tahun', $proposal_tjsl->tahun)
            ->first();

        if (!$anggaranSektor) {
            return redirect()->route("tjsl.assessment.index")->with('error', 'Anggaran not found for the sector!');
        }

        // Check if the amount is less than or equal to the remaining budget
        $anggaranDetail = $anggaranSektor->anggaranDetails->where('tema_id', $save_data['tema_id'])->first();

        if (!$anggaranDetail) {
            return redirect()->route("tjsl.assessment.index")->with('error', 'Anggaran detail not found for the sector!');
        }

        // Calculate sisa_anggaran_alokasi
        $sisaAnggaranAlokasi = $anggaranDetail->sisa_anggaran_alokasi - $save_data['jumlah_bantuan_disetujui'];
        $totalSisaAnggaran = $anggaranSektor->total_sisa_anggaran - $save_data['jumlah_bantuan_disetujui'];

        DB::beginTransaction();

        try {
            $create = AssessmentTJSL::create($save_data);

            $new_tema_id = is_array($formData['tema']) ? $formData['tema']['id'] : $formData['tema'];

            if ($proposal_tjsl->tema_id != $new_tema_id) {
                DB::table('proposal_tjsl')
                    ->where('id', $proposal_tjsl->id)
                    ->update([
                        'tema_id' => $new_tema_id,
                        'updated_at' => Carbon::now(),
                    ]);
            }

            if ($status_tjsl->status != "Draft") {
                $anggaranSektor->update([
                    'total_sisa_anggaran' => $totalSisaAnggaran,
                ]);

                $anggaranSektor->anggaranDetails()
                    ->where('tema_id', $save_data['tema_id'])
                    ->update([
                        'sisa_anggaran_alokasi' => $sisaAnggaranAlokasi,
                        'updated_at' => Carbon::now(),
                        'updated_by' => $curUser->id,
                    ]);
            }

            $this->saveLog('assessment_tjsl', $create->id, "create new record status : " . $status, $curUser->id);

            DB::commit();
            return redirect()->route("tjsl.assessment.index")->with('success', 'Data saved successfully!!');
        } catch (\Throwable $th) {
            DB::rollBack();

            Log::error('Error create Assessment: ' . $th->getMessage());

            return redirect()->route("tjsl.assessment.index")->with('error', 'Something went wrong!');
        }
    }

    public function detail($id)
    {
        if (empty($id)) {
            return redirect()->route("tjsl.assessment.index");
        }
        $details = AssessmentTJSL::with([
            'proposal.lembagaPenerimaBantuan',
            'tema',
            'status',
            'users'
        ])->where("id", $id)->first();

        if (empty($details)) {
            return redirect()->route("tjsl.assessment.index");
        }
        $sdgs = Sdgs::select('id', 'nama', 'images')->get()->map(function ($item) {
            $images = json_decode($item->images, true);
            $item->image_url = is_array($images) && count($images) > 0
                ? url('/storage/uploads/sdgs/' . (is_array($images[0]) ? ($images[0][0] ?? '') : $images[0]))
                : asset('sdgs/notfound.png');
            return $item;
        });

        $sdgs_ids = [];
        if (!empty($details->sdgs)) {
            $decoded = json_decode($details->sdgs, true);
            if (is_array($decoded)) {
                $sdgs_ids = $decoded;
            } elseif (!empty($decoded)) {
                $sdgs_ids = [$decoded];
            }
        }
        $details->sdgs_ids = $sdgs_ids;
        // Create logs
        $this->auditCustomLog(AssessmentTJSL::class, "Open Detail Tab", $id);
        return Inertia::render("TJSL/MasterData/Assessment/Detail", [
            "details" => $details,
            "sdgs" => $sdgs
        ]);
    }

    public function edit($id)
    {
        if (empty($id)) {
            return redirect()->route("tjsl.assessment.index");
        }

        $details = DB::table('assessment_tjsl as assessment')
            ->leftJoin('proposal_tjsl as proposal', 'assessment.proposal_id', '=', 'proposal.id')
            ->leftJoin('lembaga_penerima_bantuan_tjsl as lembaga', 'proposal.lembaga_penerima_bantuan_id', '=', 'lembaga.id')
            ->leftJoin('tema_tjsl as t', 'proposal.tema_id', '=', 't.id')
            ->leftJoin('status_tjsl as st', 'assessment.status_id', '=', 'st.id')
            ->leftJoin('users as pic_smi', 'assessment.users_pic_id', '=', 'pic_smi.id')
            ->select(
                'assessment.id',
                'assessment.tanggal_assessment',
                'assessment.nama_file as nama_file_assessment',
                'assessment.jumlah_bantuan_disetujui',
                'assessment.termin_pencairan',
                'assessment.memo_penyaluran_ke',
                'assessment.sdgs',
                'assessment.dokument',
                'assessment.users_pic_id',
                'assessment.tema_id', // <-- add this line
                'proposal.id as proposal_id',
                'proposal.tahun',
                'proposal.program_kegiatan',
                'proposal.no_proposal',
                'proposal.jumlah_bantuan as jumlah_bantuan_diajukan',
                'lembaga.nama as nama_lembaga',
                'lembaga.alamat',
                't.tema',
                'pic_smi.name as pic_pt_smi',
                'st.status as status',
                'assessment.tahun_penyaluran'
            )
            ->where('assessment.id', $id)
            ->first();

        if (empty($details)) {
            return redirect()->route("tjsl.assessment.index");
        }

        $details->sdgs_ids = [];
        if (!empty($details->sdgs)) {
            $decoded = json_decode($details->sdgs, true);
            if (is_array($decoded)) {
                $details->sdgs_ids = $decoded;
            } elseif (!empty($decoded)) {
                $details->sdgs_ids = [$decoded];
            }
        }

        $proposals = Proposal::whereNull('deleted_at')
            ->select('id as proposal_id', 'no_proposal')
            ->get();
        $sektors = DB::table('tema_tjsl')
            ->whereNull('deleted_at')
            ->select('id', 'tema')
            ->get();

        $statusNonAktif = DB::table('status_tjsl')->where('status', 'Non-Aktif')->first();

        $status = StatusTJSL::where('status', 'Aktif')->first();
        // Ambil semua SDGs aktif
        $sdgsList = DB::table('sdgs_tjsl')
            ->where('status_id', $status->id)
            ->whereNull('deleted_at')
            ->select('id', 'nama', 'images')
            ->get();

        // Ambil SDGs nonaktif yang ada di details->sdgs_ids
        $sdgsNonActiveFromDetails = [];
        if (!empty($details->sdgs_ids)) {
            $sdgsNonActiveFromDetails = DB::table('sdgs_tjsl')
                ->where('status_id', $statusNonAktif->id)
                ->whereNull('deleted_at')
                ->whereIn('id', $details->sdgs_ids)
                ->select('id', 'nama', 'images')
                ->get();
        }

        // Gabungkan SDGs aktif dan SDGs nonaktif yang dipilih di details
        $sdgsCombined = $sdgsList->concat($sdgsNonActiveFromDetails)->unique('id')->values();

        // Map untuk menambah image_url
        $sdgs = $sdgsCombined->map(function ($item) {
            $images = json_decode($item->images, true);
            $filename = null;
            if (is_array($images) && count($images) > 0) {
                $filename = is_array($images[0]) ? ($images[0][0] ?? null) : $images[0];
            }
            if ($filename) {
                $item->image_url = url('/storage/uploads/sdgs/' . $filename);
            } else {
                $item->image_url = asset('sdgs/notfound.png');
            }
            return $item;
        });

        if (!empty($details->dokument)) {
            $decodedDokument = json_decode($details->dokument, true);
            $details->dokument = is_array($decodedDokument) ? $decodedDokument : [];
        } else {
            $details->dokument = [];
        }

        // Tahun Penyaluran List
        $tahunPenyaluranList = [
            [
                "value" => date('Y'),
                "label" => date('Y'),
            ],
            [
                "value" => date('Y', strtotime('+1 year')),
                "label" => date('Y', strtotime('+1 year')),
            ]
        ];

        // Get detail memo penyaluran base on memo payung
        $memoPayung = MemoPayung::where("tahun", $details->tahun_penyaluran)->first();

        $memoPenyaluran = MemoPenyaluran::where("memo_payung_id", $memoPayung?->id)->where("penyaluran_ke", $details->memo_penyaluran_ke)->exists();

        $penyaluranList = MemoPenyaluran::where("memo_payung_id", $memoPayung?->id)->pluck('penyaluran_ke')->toArray();

        return Inertia::render("TJSL/MasterData/Assessment/Edit", [
            "details" => $details,
            "proposals" => $proposals,
            "sektor_tjsl" => $sektors,
            "sdgs_tjsl" => $sdgs,
            "tahun_penyaluran" => $tahunPenyaluranList,
            "memo_penyaluran" => $memoPenyaluran,
            "penyaluran_done" => $penyaluranList
        ]);
    }

    public function update(Request $request)
    {
        $formData   = $request->input('form');
        $fileData   = $request->file('form.dokument');
        $proposal   = $formData['proposal_id'] ?? null;
        $status     = $request->input("status");
        $id         = $request->input("id");
        $curUser    = Auth::user();
        $sisaAnggaran = 0;
        $diffTema = false;

        // Get data exist assessment
        $assessment = AssessmentTJSL::find($id);

        if (!$assessment) {
            return redirect()->route("tjsl.assessment.index")->with('error', 'Assessment not found!');
        }

        $fileNames = [];
        if (!empty($fileData)) {
            if (is_array($fileData)) {
                foreach ($fileData as $file) {
                    $newFileName = fileUploadNameUnix($file->getClientOriginalName());
                    $fileNames[] = $newFileName;
                    $file->storeAs('tjsl/uploads/assessment', $newFileName, 'public');
                }
            } else {
                $newFileName = fileUploadNameUnix($fileData->getClientOriginalName());
                $fileNames[] = $newFileName;
                $fileData->storeAs('tjsl/uploads/assessment', $newFileName, 'public');
            }
        } else {
            if (!empty($formData['dokument']) && is_array($formData['dokument'])) {
                $fileNames = $formData['dokument'];
            }
        }

        $status_tjsl = StatusTJSL::where('status', $status)->first();
        if ($status_tjsl) {
            $status_id = $status_tjsl->id;
        } else {
            return redirect()->route("tjsl.assessment.index")->with('error', 'Status not found!');
        }

        $proposal_tjsl = Proposal::where('id', $proposal)->first();
        if ($proposal_tjsl) {
            $proposal_id = $proposal_tjsl->id;
            $users_pic_id = $formData['users_pic_id'];
        } else {
            return redirect()->route("tjsl.assessment.index")->with('error', 'nomor proposal not found!');
        }

        $anggaranSektor = AnggaranTjsl::where('tahun', $proposal_tjsl->tahun)
            ->first();

        if (!$anggaranSektor) {
            return redirect()->route("tjsl.assessment.index")->with('error', 'Anggaran not found for the sector!');
        }

        $save_data = [
            'proposal_id'            => $proposal_id,
            'users_pic_id'           => $users_pic_id,
            'tanggal_assessment'     => !empty($formData["tanggal_assessment"])
                ? Carbon::parse($formData["tanggal_assessment"])->format('Y-m-d')
                : null,
            'tema_id'                => is_array($formData['tema']) ? $formData['tema']['id'] : $formData['tema'],
            'nama_file'                  => $formData['nama_file_assessment'] ?? '',
            'termin_pencairan'       => $formData['termin_pencairan'],
            'memo_penyaluran_ke'     => $formData['memo_penyaluran_ke'],
            'jumlah_bantuan_disetujui' => is_string($formData['jumlah_bantuan_disetujui'])
                ? (float)str_replace('.', '', $formData['jumlah_bantuan_disetujui'])
                : $formData['jumlah_bantuan_disetujui'],
            'dokument'               => json_encode($fileNames ?? []),
            'updated_by'             => $curUser->id,
            'updated_at'             => Carbon::now(),
            'status_id'              => $status_id,
            'sdgs'                => is_array($formData['sdgs']) ? json_encode($formData['sdgs']) : json_encode([$formData['sdgs']]),
        ];

        // Calcullated total sisa anggaran
        $previousChippedTotalAlokasi = $anggaranSektor->total_alokasi - $anggaranSektor->total_sisa_anggaran;
        $totalSisaAnggaran = $anggaranSektor->total_sisa_anggaran + $previousChippedTotalAlokasi - $save_data['jumlah_bantuan_disetujui'];

        // Calcullate sisa_anggaran_alokasi base on tema_id change from before or not
        $anggaranDetail = $anggaranSektor->anggaranDetails->where('tema_id', $save_data['tema_id'])->first();

        if (!$anggaranDetail) {
            return redirect()->route("tjsl.assessment.index")->with('error', 'Anggaran detail not found for the sector!');
        }

        if ($save_data['tema_id'] === $assessment->tema_id) {
            $sisaAnggaran = $anggaranDetail->sisa_anggaran_alokasi + $assessment->jumlah_bantuan_disetujui - $save_data['jumlah_bantuan_disetujui'];
        } else {
            $diffTema = true;
            $sisaAnggaran = $anggaranDetail->sisa_anggaran_alokasi - $save_data['jumlah_bantuan_disetujui'];
        }

        DB::beginTransaction();

        try {
            Proposal::where('id', $proposal_id)
                ->update([
                    'tema_id' => is_array($formData['tema']) ? $formData['tema']['id'] : $formData['tema'],
                    'updated_at' => Carbon::now(),
                ]);

            // Update anggaran detail sisa_anggaran base on diff tema or not
            if ($diffTema) {
                // If tema_id changed, update the old tema_id anggaran detail
                $oldTemaId = $assessment->tema_id;

                $oldAnggaranDetail = $anggaranSektor->anggaranDetails->where('tema_id', $oldTemaId)->first();

                if ($oldAnggaranDetail) {
                    $oldAnggaranDetail->update([
                        'sisa_anggaran_alokasi' => $oldAnggaranDetail->sisa_anggaran_alokasi + $assessment->jumlah_bantuan_disetujui,
                        'updated_at' => Carbon::now(),
                        'updated_by' => $curUser->id,
                    ]);
                }

                // Update the new tema_id anggaran detail
                $anggaranDetail->update([
                    'sisa_anggaran_alokasi' => $sisaAnggaran,
                    'updated_at' => Carbon::now(),
                    'updated_by' => $curUser->id,
                ]);
            } else {
                // If tema_id not changed, just update the anggaran detail
                $anggaranDetail->update([
                    'sisa_anggaran_alokasi' => $sisaAnggaran,
                    'updated_at' => Carbon::now(),
                    'updated_by' => $curUser->id,
                ]);
            }

            // Update total sisa anggaran
            $anggaranSektor->update([
                'total_sisa_anggaran' => $totalSisaAnggaran,
            ]);

            // update data
            $update = AssessmentTJSL::where('id', $id)->update($save_data);

            // Save Log
            $this->saveLog('assessment_tjsl', $id, "update record status : " . $status, $curUser->id);

            DB::commit();

            return redirect()->route("tjsl.assessment.index")->with('success', 'Data updated successfully!!');
        } catch (\Throwable $th) {
            DB::rollBack();

            Log::error('Error update Assessment: ' . $th->getMessage());

            return redirect()->route("tjsl.assessment.index")->with('error', 'Something went wrong!');
        }
    }

    public function getDataProposal(Request $request)
    {
        $proposal_id = $request->input("proposal_id");
        $tahun = $request->input("tahun");
        $proposal = Proposal::with(['lembagaPenerimaBantuan', 'tema'])->find($proposal_id);

        if (!$proposal) {
            return response()->json(['error' => 'Proposal not found'], 404);
        }

        if (!$tahun) {
            $tahun = $proposal->tahun;
        }

        // NEW: cek apakah sudah ada anggaran_tjsl utk tahun proposal
        $hasAnggaran = AnggaranTjsl::where('tahun', $tahun)
            ->exists();

        if (!$hasAnggaran) {
            return response()->json([
                "tahun" => $proposal->tahun,
                "no_proposal" => "",
                "program_kegiatan" => "",
                "nama" => '',
                "nama_pic" => "",
                "tema" => null,
                "jumlah_bantuan" => "",
                "alamat_lembaga_penerima_bantuan" => "",
                "has_anggaran" => $hasAnggaran, // <--- add
                "message" => "Anggaran tidak tersedia untuk tahun ini"
            ], 200);
        }

        $survey = FSA::where('proposal_id', $proposal_id)
            ->whereNull('deleted_at')
            ->where('status_id', 4) // Status survey awal
            ->orderByDesc('id')
            ->first();

        $nama_pic = '';

        if ($survey && $survey->users_pic_id) {
            $user_pic = DB::table('users')->where('id', $survey->users_pic_id)->first();
            $nama_pic = $user_pic ? $user_pic->name : '';
        }

        return response()->json([
            "tahun" => $proposal->tahun,
            "no_proposal" => $proposal->no_proposal,
            "program_kegiatan" => $proposal->program_kegiatan,
            "nama" => $proposal->lembagaPenerimaBantuan->nama ?? '',
            "nama_pic" => $nama_pic,
            "tema" => $proposal->tema->tema ?? '',
            "jumlah_bantuan" => $proposal->jumlah_bantuan,
            "alamat_lembaga_penerima_bantuan" => $proposal->lembagaPenerimaBantuan->alamat ?? '',
            "has_anggaran" => $hasAnggaran, // <--- add
        ]);
    }

    public function getHistoryLogs($id)
    {
        $query = LogHistoryTjsl::select('history_changes_log_tjsl.id', 'users.name as name', 'history_changes_log_tjsl.created_at', 'history_changes_log_tjsl.actions', 'history_changes_log_tjsl.modules')
            ->leftJoin('users', 'users.id', '=', 'history_changes_log_tjsl.created_by')
            ->where('ids_primary_module', $id)
            ->where('modules', 'assessment_tjsl')
            ->orderBy('history_changes_log_tjsl.created_at', 'DESC')
            ->get();

        return [
            'data' => $query
        ];
    }

    public function download($id)
    {
        // Find data
        $search = AssessmentTJSL::find($id);
        $curUser = Auth::user();
        $fileNotExist = [];

        if (empty($search)) return redirect()->route("tjsl.assessment.index")->with('error', 'Data not found!');

        // Check if file exist
        $files = json_decode($search->dokument);

        if (empty($files)) return redirect()->route("tjsl.assessment.index")->with('error', 'No file can be downloaded!');
        foreach ($files as $key => $file) :

            // Check if exist files
            $fullPath = public_path('storage/tjsl/uploads/assessment/' . $file);

            if (!File::exists($fullPath)) :
                $fileNotExist[] = $file;
            endif;

        endforeach;

        if (count($fileNotExist) === count($files)) return redirect()->route("tjsl.proposal.index")->with('error', 'No file can be downloaded!');

        // Create a new zip file
        $zip = new ZipArchive();
        $zipFileName = 'assessment' . $search->nama_file_assessment . '.zip';
        $zipFilePath = storage_path('app/public/' . $zipFileName);

        if ($zip->open($zipFilePath, ZipArchive::CREATE) !== TRUE) {
            return redirect()->route("tjsl.assessment.index")->with('error', 'Failed to create zip file!');
        }

        // Add files to the zip archive
        foreach ($files as $file) {
            // Get the full path to the file in public/storage/uploads
            $fullPath = public_path('storage/tjsl/uploads/assessment/' . $file);

            // Add file to the zip with its base name (without the full path)
            $zip->addFile($fullPath, basename($fullPath));
        }

        // Close the zip file
        $zip->close();

        $saveLog = $this->saveLog('assessment_tjsl', $id, "download dokumen Assessment", $curUser->id);

        // Create logs
        $this->auditCustomLog(AssessmentTJSL::class, "Download", $id);

        // Return the zip file as a download response
        return response()->download($zipFilePath)->deleteFileAfterSend(true);
    }

    public function EditPic(Request $request, $id)
    {
        try {
            $request->validate([
                'users_pic_id' => 'required|exists:users,id',
            ]);

            $user = Auth::user();
            $assessment = AssessmentTJSL::find($id);
            $oldPic = $assessment->users;
            if (!$assessment) {
                return response()->json(['success' => false, 'message' => 'Data not found!'], 404);
            }

            $assessment->users_pic_id = $request->input('users_pic_id');
            $assessment->updated_at = Carbon::now();
            $assessment->save();

            $picUser = User::find($request->input('users_pic_id'));
            $picName = $picUser ? $picUser->name : $request->input('users_pic_id');

            $newPic = $picUser;

            $sendNotification = new NotificationService();
            $sendNotificationSystem = new ChangePICNotification();

            // send notificationFrom
            $sendNotification->sendPicChangedNotification(
                $oldPic->email,
                $assessment->proposal->no_proposal,
                $assessment->proposal->lembagaPenerimaBantuan->nama,
                $assessment->proposal->stakeholder->jenis_stakeholder->nama,
                $oldPic->name,
                $newPic->name,
                $oldPic->name,
                "Assessment"
            );

            // send notificationTo
            $sendNotification->sendPicChangedNotification(
                $newPic->email,
                $assessment->proposal->no_proposal,
                $assessment->proposal->lembagaPenerimaBantuan->nama,
                $assessment->proposal->stakeholder->jenis_stakeholder->nama,
                $oldPic->name,
                $newPic->name,
                $newPic->name,
                "Assessment"
            );

            // Save to notification system
            $sendNotificationSystem->sendNotificationSystem(
                $assessment,
                [$oldPic->id, $newPic->id],
                "PIC telah diubah pada data Assessment Proposal " . $assessment->proposal->no_proposal . " Dari PIC " . $oldPic->name . " ke PIC " . $newPic->name . " <a href='" . route('tjsl.assessment.detail', $assessment->id) . "'>Lihat Detail</a>"
            );

            $this->saveLog(
                'assessment_tjsl',
                $id,
                "update user pic to: " . $picName,
                $user ? $user->id : null
            );

            return response()->json(['success' => true, 'message' => 'PIC berhasil diupdate.']);
        } catch (\Throwable $th) {
            Log::error('Error updating users_pic_id: ' . $th->getMessage());
            return response()->json([
                'success' => false,
                'message' => 'Failed to update PIC.',
                'error' => $th->getMessage()
            ], 500);
        }
    }

    public function delete($id)
    {
        $user = Auth::user();

        try {
            $assessment = AssessmentTJSL::find($id);
            if (!$assessment) {
                return response()->json(['success' => false, 'message' => 'Data not found!'], 404);
            }
            // Soft delete (set deleted_at)
            $assessment->deleted_at = Carbon::now();
            $assessment->updated_by = $user ? $user->id : null;
            $assessment->save();

            // Update anggaran detail sisa_anggaran_alokasi
            $anggaranSektor = AnggaranTjsl::where('tahun', $assessment->proposal->tahun)
                ->first();

            if (!$anggaranSektor) {
                return response()->json(['success' => false, 'message' => 'Anggaran not found for the sector!'], 404);
            }

            $anggaranDetail = $anggaranSektor->anggaranDetails->where('tema_id', $assessment->tema_id)->first();

            if (!$anggaranDetail) {
                return response()->json(['success' => false, 'message' => 'Anggaran detail not found for the sector!'], 404);
            }

            // Calculate sisa_anggaran_alokasi
            $sisaAnggaran = $anggaranDetail->sisa_anggaran_alokasi + $assessment->jumlah_bantuan_disetujui;

            $anggaranDetail->sisa_anggaran_alokasi = $sisaAnggaran;
            $anggaranDetail->updated_at = Carbon::now();
            $anggaranDetail->updated_by = $user ? $user->id : null;
            $anggaranDetail->save();

            $this->saveLog(
                'assessment_tjsl',
                $id,
                'delete record',
                $user ? $user->id : null
            );

            return response()->json(['success' => true, 'message' => 'Data berhasil dihapus.']);
        } catch (\Throwable $th) {
            Log::error('Error deleting assessment: ' . $th->getMessage());
            return response()->json([
                'success' => false,
                'message' => 'Failed to delete data.',
                'error' => $th->getMessage()
            ], 500);
        }
    }

    public function checkAnggaran(Request $request)
    {
        $sektor = $request->input('sektor_tjsl_id');
        $proposal = $request->input('proposal_id');
        $tahun = $request->input('tahun');
        $jumlah_bantuan = $request->input('jumlah_bantuan_disetujui');

        // Get data anggaran for the given year and sector by proposal
        $proposal = Proposal::find($proposal);

        if (!$proposal) {
            return response()->json(['success' => false, 'message' => 'Proposal not found!'], 404);
        }

        $anggaran = AnggaranTjsl::where('tahun', $tahun)
            ->first();

        if (!$anggaran) {
            return response()->json(['success' => false, 'message' => 'Anggaran tidak ditemukan untuk tahun ini!'], 404);
        }

        // Check if the amount is within the budget for the sector
        $anggaranSektor = $anggaran->anggaranDetails->firstWhere('tema_id', $sektor);

        if (!$anggaranSektor) {
            return response()->json(['success' => false, 'message' => 'Anggaran belum di alokasikan untuk Sektor yang di pilih!'], 404);
        }

        if ($jumlah_bantuan < $anggaranSektor->sisa_anggaran_alokasi) {
            return response()->json([
                'success' => true,
                'has_sisa_anggaran' => false,
                'message' => null,
                'anggaran_sisa' => $anggaranSektor->sisa_anggaran
            ], 200);
        }

        // Check if the amount exceeds the remaining budget
        if ($jumlah_bantuan > $anggaranSektor->sisa_anggaran_alokasi) {

            $sisaAnggaran = empty($anggaranSektor->sisa_anggaran_alokasi)
                ? 0
                : $anggaranSektor->sisa_anggaran_alokasi;

            return response()->json([
                'success' => false,
                'has_sisa_anggaran' => true,
                'message' => 'Jumlah bantuan yang disetujui tidak boleh melebihi dari sisa anggaran bantuan TJSL sebesar Rp ' . number_format($sisaAnggaran, 0, ',', '.'),
                'anggaran_sisa' => $sisaAnggaran
            ], 200);
        }

        return response()->json([
            'success' => true,
            'has_sisa_anggaran' => false,
            'message' => null,
            'anggaran_sisa' => $anggaranSektor->sisa_anggaran
        ], 200);
    }

    public function checkAnggaranEdit(Request $request)
    {
        $sektor = $request->input('sektor_tjsl_id');
        $proposal = $request->input('proposal_id');
        $jumlah_bantuan = $request->input('jumlah_bantuan_disetujui');
        $assessmentId = $request->input('assessment_id');

        // Get data existting assessment
        $assessment = AssessmentTJSL::find($assessmentId);

        if (!$assessment) {
            return response()->json(['success' => false, 'message' => 'Assessment not found!'], 404);
        }

        // Get data anggaran for the given year and sector by proposal
        $proposal = Proposal::find($proposal);

        if (!$proposal) {
            return response()->json(['success' => false, 'message' => 'Proposal not found!'], 404);
        }

        $anggaran = AnggaranTjsl::where('tahun', $proposal->tahun)
            ->whereNull('deleted_at')
            ->first();

        if (!$anggaran) {
            return response()->json(['success' => false, 'message' => 'Anggaran not found for the year!'], 404);
        }

        // Split Checking if sektor is same or not
        $sisaAnggaran = 0;

        // If the current assessment from draft to Selesai
        if ($assessment->status->status == 'Draft') {

            $sisa_anggaran = $anggaran->anggaranDetails->firstWhere('tema_id', $sektor)->sisa_anggaran_alokasi;

            if ($sisa_anggaran < $jumlah_bantuan) {
                return response()->json([
                    'success' => false,
                    'has_sisa_anggaran' => false,
                    'message' => 'Jumlah bantuan yang disetujui tidak boleh melebihi dari sisa anggaran bantuan TJSL sebesar Rp ' . number_format($sisa_anggaran, 0, ',', '.'),
                    'anggaran_sisa' => $sisa_anggaran
                ], 200);
            }
        }

        if ($assessment->tema_id == $sektor) {
            // If the sector is the same, we need to calculate the remaining budget
            $sisaAnggaran = $anggaran->anggaranDetails->firstWhere('tema_id', $sektor)->sisa_anggaran_alokasi + $assessment->jumlah_bantuan_disetujui;
        } else {
            // If the sector is different, we need to get the remaining budget for the new sector
            $sisaAnggaran = $anggaran->anggaranDetails->firstWhere('tema_id', $sektor)->sisa_anggaran_alokasi;
        }

        // Check if the amount exceeds the remaining budget
        if ($jumlah_bantuan > $sisaAnggaran) {

            $sisaAnggaran = empty($sisaAnggaran)
                ? 0
                : $sisaAnggaran;

            return response()->json([
                'success' => false,
                'has_sisa_anggaran' => false,
                'message' => 'Jumlah bantuan yang disetujui tidak boleh melebihi dari sisa anggaran bantuan TJSL sebesar Rp ' . number_format($sisaAnggaran, 0, ',', '.'),
                'anggaran_sisa' => $sisaAnggaran
            ], 200);
        }

        return response()->json([
            'success' => true,
            'has_sisa_anggaran' => true,
            'message' => null,
            'anggaran_sisa' => $sisaAnggaran
        ], 200);
    }

    public function checkAnggaranExist(Request $request)
    {
        $tahun = $request->input('tahun');

        $anggaran = AnggaranTjsl::where('tahun', $tahun)
            ->whereNull('deleted_at')
            ->first();

        if (!$anggaran) {
            return response()->json(['success' => false, 'hasAnggaran' => false, 'message' => 'Anggaran not found for the year!'], 200);
        }

        return response()->json(['success' => true, 'has_anggaran' => true, 'anggaran' => $anggaran], 200);
    }
}
