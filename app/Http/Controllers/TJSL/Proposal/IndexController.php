<?php

namespace App\Http\Controllers\TJSL\Proposal;

use App\Domain\IAM\Models\User;
use App\Domain\PUMK\MasterData\Traits\NumbersFormat;
use App\Domain\TJSL\LogHistory\Models\LogHistoryTjsl;
use App\Domain\TJSL\LogHistory\Traits\LogHistoryTjslTraits;
use App\Domain\TJSL\MasterData\Models\JenisStakeholder;
use App\Domain\TJSL\MasterData\Models\LembagaPenerimaBantuan;
use App\Domain\TJSL\MasterData\Models\MasterLembagaPenyalur;
use App\Domain\TJSL\MasterData\Models\Proposal as ProposalModels;
use App\Domain\TJSL\MasterData\Models\ProposalLembagaPenerima;
use App\Domain\TJSL\MasterData\Models\ProposalLembagaPenyalur;
use App\Domain\TJSL\MasterData\Models\Stakeholder;
use App\Domain\TJSL\MasterData\Models\StatusTJSL;
use App\Domain\TJSL\MasterData\Models\Tema;
use App\Domain\TJSL\MasterData\Models\Wilayah;
use App\Domain\TJSL\Traits\Ldap;
use App\Domain\TJSL\Traits\Proposal;
use App\Http\Controllers\Controller;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;
use ZipArchive;
use Illuminate\Support\Facades\File;

class IndexController extends Controller
{
    use Proposal;
    use Ldap;
    use LogHistoryTjslTraits;
    use NumbersFormat;

    public function index()
    {

        return Inertia::render('TJSL/Proposal/Index', [
            'active' => 'proposal',
        ]);
    }

    public function list_allTask(Request $request)
    {
        $query = ProposalModels::query()
            ->select(['proposal_tjsl.id', 'tahun', 'no_proposal as nomor_proposal', 'pl.nama', 'judul', 'u.name as nama_pic', 'tanggal_proposal', 'st.status'])
            ->leftJoin('lembaga_penerima_bantuan_tjsl as pl', 'pl.id', '=', 'proposal_tjsl.lembaga_penerima_bantuan_id')
            ->leftJoin('users as u', 'u.id', '=', 'proposal_tjsl.users_pic_id')
            ->leftJoin('status_tjsl as st', 'st.id', '=', 'proposal_tjsl.status_proposal_id');

        // Filter by search term if provided
        if ($request->has('search') || !empty($request->input("search"))) {

            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('no_proposal', 'like', '%' . $search . '%')
                    ->orWhere('pl.nama', 'like', '%' . $search . '%')
                    ->orWhere('judul', 'like', '%' . $search . '%')
                    ->orWhere('u.name', 'like', '%' . $search . '%')
                    ->orWhere('tanggal_proposal', 'like', '%' . $search . '%')
                    ->orWhere("st.status", 'like', '$' . $search . '%');
            });
        }

        // Filter by year if provided
        if ($request->has('year') && !empty($request->input('year'))) {
            $query->where('tahun', $request->input('year'));
        }

        // Filter by status if provided
        if ($request->has('status') && !empty($request->input('status'))) {
            $query->where('proposal_tjsl.status_proposal_id', $request->input('status'));
        }

        // Sort by request if exist
        if ($request->has('sortColumn') && !empty($request->input('sortColumn'))) :
            $query->orderBy($request->input('sortColumn'), $request->input("sortOrder"));
        else :
            $query->orderBy('proposal_tjsl.updated_at', "DESC");
        endif;

        $data = $query->paginate($request->get('per_page', 10));

        return [
            'data' => $data
        ];
    }

    public function list_myTask(Request $request)
    {
        $query = ProposalModels::query()
            ->select(['proposal_tjsl.id', 'tahun', 'no_proposal as nomor_proposal', 'pl.nama', 'judul', 'u.name as nama_pic', 'tanggal_proposal', 'st.status'])
            ->leftJoin('lembaga_penerima_bantuan_tjsl as pl', 'pl.id', '=', 'proposal_tjsl.lembaga_penerima_bantuan_id')
            ->leftJoin('users as u', 'u.id', '=', 'proposal_tjsl.users_pic_id')
            ->leftJoin('status_tjsl as st', 'st.id', '=', 'proposal_tjsl.status_proposal_id');

        // Filter by search term if provided
        if ($request->has('search') || !empty($request->input("search"))) {

            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('no_proposal', 'like', '%' . $search . '%')
                    ->orWhere('pl.nama', 'like', '%' . $search . '%')
                    ->orWhere('judul', 'like', '%' . $search . '%')
                    ->orWhere('u.name', 'like', '%' . $search . '%')
                    ->orWhere('tanggal_proposal', 'like', '%' . $search . '%')
                    ->orWhere("st.status", 'like', '$' . $search . '%');
            });
        }

        // Filter by year if provided
        if ($request->has('year') && !empty($request->input('year'))) {
            $query->where('tahun', $request->input('year'));
        }

        // Filter by status if provided
        if ($request->has('status') && !empty($request->input('status'))) {
            $query->where('proposal_tjsl.status_proposal_id', $request->input('status'));
        }

        // Sort by request if exist
        if ($request->has('sortColumn') && !empty($request->input('sortColumn'))) :
            $query->orderBy($request->input('sortColumn'), $request->input("sortOrder"));
        else :
            $query->orderBy('proposal_tjsl.updated_at', "DESC");
        endif;

        $data = $query->where('users_pic_id', Auth::user()->id)->paginate($request->get('per_page', 10));

        return [
            'data' => $data
        ];
    }

    public function detail($id)
    {
        $proposal = ProposalModels::with([
            'lembagaPenerimaBantuan',
            'Wilayah',
            'Status',
            'Stakeholder',
        ])->find($id);

        if (!$proposal) {
            return redirect()->route('tjsl.proposal.index')->with('error', 'Proposal not found.');
        }

        // Render the detail view with the proposal data
        $renderStakeholder = (!empty($proposal->Stakeholder)) ? json_decode($proposal->Stakeholder->data, true) : [];
        $stackHolder = $proposal->Stakeholder->jenis ?? '';
        $renderStakeholder["id"] = (int)$proposal->Stakeholder->id ?? 0;

        $render = [
            "id" => $proposal->id,
            "status" => $proposal->Status->status,
            "stakeholder" => $stackHolder,
            "stakeholder_nama_yayasan" => "",
            "stakeholder_nama_pic" => "",
            "stakeholder_nomor_kontak" => "",
            "nomor_proposal" => $proposal->no_proposal,
            "tahun_proposal" => $proposal->tahun,
            "judul_proposal" => $proposal->judul,
            "tema_proposal" => $proposal->tema->tema ?? '',
            "deskripsi_proposal" => $proposal->deskripsi,
            "wilayah" => $proposal->Wilayah->nama ?? '',
            "jumlah_penerima_bantuan" => $proposal->jumlah_penerima_bantuan,
            "email_pic" => $proposal->users->email,
            "nama_pic_pt_smi" => $proposal->users->name,
            "dokument" => (empty($proposal->dokument)) ? "" : implode(";", json_decode($proposal->dokument)),
            "tanggal_proposal" => Carbon::parse($proposal->tanggal_proposal)->format('d-m-Y'),
            "users_pic_id" => $proposal->users_pic_id,
            "stakeholder_nama_yayasan" => $renderStakeholder['nama_yayasan_lembaga_kelompok_penyalur'] ?? '',
            "stakeholder_nama_pic" => $renderStakeholder['nama_pic'] ?? '',
            "stakeholder_nomor_kontak" => $renderStakeholder['nomor_kontak_pic'] ?? '',
        ];

        return Inertia::render('TJSL/Proposal/Detail', [
            'active'      => 'proposal',
            'proposal'    => $render, // <-- pass proposal data as prop
        ]);
    }

    public function Edit($id)
    {
        // Fetch proposal with relations
        $proposal = ProposalModels::with([
            'ProposalLembagaPenyalur',
            'ProposalLembagaPenerima',
            'Wilayah',
            'Status',
            'Stakeholder',
            'tema',
            'users'
        ])->find($id);

        if (!$proposal) {
            return redirect()->route('tjsl.proposal.index')->with('error', 'Proposal not found.');
        }

        // Prepare supporting data
        $wilayah = Wilayah::get(['id as value', 'nama as label'])->toArray();
        $tema = Tema::get(['id as value', 'tema as label'])->toArray();

        // Prepare proposal data for frontend
        $stakeholderData = json_decode(optional($proposal->Stakeholder)->data, true) ?? [];
        $stakeholderJenis = optional($proposal->Stakeholder)->jenis ?? '';

        // Map lembaga penerima
        $lembagaPenerima = [];
        foreach ($proposal->ProposalLembagaPenerima as $item) {
            $lembagaPenerima[] = [
                'id' => $item->id ?? 0,
                'value' => $item->nama ?? '',
                'master_lembaga_penerima_bantuan_id' => $item->master_lembaga_penerima_bantuan_id ?? 0,
            ];
        }

        // Map dokumen proposal
        $dokumenProposal = [];
        if (!empty($proposal->dokument)) {
            $dokumenProposal = json_decode($proposal->dokument, true);
        }

        // Map lembaga penyalur bantuan
        $lembagaPenyalurBantuan = [
            'id' => optional($proposal->ProposalLembagaPenyalur)->id ?? 0,
            'value' => optional($proposal->ProposalLembagaPenyalur)->nama ?? '',
            'master_lembaga_penyaluran_bantuan_id' => optional($proposal->ProposalLembagaPenyalur)->master_lembaga_penyaluran_bantuan_id ?? 0,
        ];

        $editForm = [
            'stakeholder_pengusul' => $stakeholderJenis,
            'nama_yayasan_lembaga_kelompok_penyalur' => [
                'id' => $stakeholderData['id'] ?? 0,
                'value' => $stakeholderData['nama_yayasan_lembaga_kelompok_penyalur'] ?? '',
            ],
            'nama_pic' => $stakeholderData['nama_pic'] ?? '',
            'nomor_kontak_pic' => $stakeholderData['nomor_kontak_pic'] ?? '',
            'komisi' => $stakeholderData['komisi'] ?? '',
            'nama_anggota_pengusul' => $stakeholderData['nama_anggota_pengusul'] ?? '',
            'fraksi' => $stakeholderData['fraksi'] ?? '',
            'nama_lembaga_penyalur' => [
                'id' => isset($stakeholderData['nama_lembaga_penyalur']['id']) ? $stakeholderData['nama_lembaga_penyalur']['id'] : 0,
                'value' => isset($stakeholderData['nama_lembaga_penyalur']['value']) ? $stakeholderData['nama_lembaga_penyalur']['value'] : (is_array($stakeholderData['nama_lembaga_penyalur'] ?? null) ? '' : ($stakeholderData['nama_lembaga_penyalur'] ?? '')),
            ],
            'nama_pic_dpr' => $stakeholderData['nama_pic_dpr'] ?? '',
            'nomor_kontak_pic_dpr' => $stakeholderData['nomor_kontak_pic_dpr'] ?? '',
            'kementerian' => $stakeholderData['kementerian'] ?? '',
            'nama_pic_kementerian' => $stakeholderData['nama_pic_kementerian'] ?? '',
            'nomor_kontak_kementerian' => $stakeholderData['nomor_kontak_kementerian'] ?? '',
            'tahun' => $proposal->tahun ?? '',
            'nomor_proposal' => $proposal->nomor_proposal ?? '',
            'nama_lembaga_penyalur_bantuan' => $lembagaPenyalurBantuan,
            'email_lembaga_penyalur_bantuan' => optional($proposal->ProposalLembagaPenyalur)->email ?? '',
            'npwp_lembaga_penyalur_bantuan' => optional($proposal->ProposalLembagaPenyalur)->npwp ?? '',
            'nib_lembaga_penyalur_bantuan' => optional($proposal->ProposalLembagaPenyalur)->nib ?? '',
            'lembaga_penerima_bantuan' => $lembagaPenerima,
            'judul_proposal' => $proposal->judul ?? '',
            'tema_proposal' => $proposal->tema_id ?? '',
            'tanggal_proposal' => $proposal->tanggal_proposal ?? '',
            'deskripsi_proposal' => $proposal->deskripsi ?? '',
            'wilayah' => $proposal->wilayah_id ?? '',
            'jumlah_penerima_bantuan' => $proposal->jumlah_penerima_bantuan ?? '',
            'email_pic_pt_smi' => optional($proposal->users)->email ?? '',
            'nama_pic_pt_smi' => optional($proposal->users)->name ?? '',
            'proposal_pic_id' => optional($proposal->users)->id ?? null,
            'dokumen_proposal' => $dokumenProposal,
        ];

        return Inertia::render('TJSL/Proposal/Edit', [
            'active' => 'proposal',
            'form' => $editForm,
            'wilayah' => $wilayah,
            'tema' => $tema,
            'curentYear' => $proposal->tahun ?? date('Y'),
            'uniqueCode' => $proposal->nomor_proposal ?? '',
            'id'          => $id
        ]);
    }

    public function create()
    {
        // Get Wilayah List
        $wilayah = Wilayah::get(['id as value', 'nama as label'])->toArray();

        // Get Tema List
        $tema = Tema::get(['id as value', 'tema as label'])->toArray();

        // Get List Stakholder
        $stakeholders = JenisStakeholder::get(['id as value', 'nama as label'])->toArray();

        $uniqueCode = $this->generateProposalCode();

        // Get list lembaga penerima bantuan
        $lembagaPenerimaBantuan = LembagaPenerimaBantuan::get(['id as value', 'nama as label'])->toArray();

        return Inertia::render('TJSL/Proposal/Create', [
            'active' => 'proposal',
            'wilayah' => $wilayah,
            'tema' => $tema,
            'curentYear' => date('Y'),
            'uniqueCode' => $uniqueCode,
            'stakeholders' => $stakeholders,
            'lembagaPenerimaBantuan' => $lembagaPenerimaBantuan,
        ]);
    }

    public function store(Request $request)
    {
        $forms      = $request->input('form');
        $fileData   = $request->file('form');
        $status     = $request->input('status');
        $fileNames  = [];
        $latestProposal = $this->generateProposalCode();

        if (empty($forms) && empty($fileData)) return;

        // Handle file uploads
        if (!empty($fileData) && isset($fileData["dokumen_proposal"])) {
            foreach ($fileData["dokumen_proposal"] as $value) {
                $fileNames[] = $value->getClientOriginalName();
                $value->storeAs('tjsl/uploads/proposal', $value->getClientOriginalName(), 'public');
            }
        } elseif (!empty($forms['dokumen_proposal']) && is_array($forms['dokumen_proposal'])) {
            // If files are already uploaded (string names)
            $fileNames = $forms['dokumen_proposal'];
        }

        // Status Information
        $statusString = StatusTJSL::find($status);
        $usersPic = empty($forms['email_pic_pt_smi'])
            ? Auth::user()
            : User::where('email', $forms['email_pic_pt_smi'])->first();

        // Stakeholder handling (if needed, create or use existing)
        $stakeholderId = null;
        if (!empty($forms['stakeholder_id'])) {
            $stakeholderId = $forms['stakeholder_id'];
        } else {
            // Optionally create stakeholder if needed, or leave null
            $stakeholderId = null;
        }

        // Lembaga penerima bantuan id
        $lembagaPenerimaBantuanId = null;
        if (!empty($forms['lembaga_penerima_bantuan_id'])) {
            $lembagaPenerimaBantuanId = $forms['lembaga_penerima_bantuan_id'];
        } elseif (!empty($forms['lembaga_penerima_bantuan'][0]['value'])) {
            $lembagaPenerimaBantuanId = $forms['lembaga_penerima_bantuan'][0]['value'];
        }

        // Prepare Proposal data
        $propDatas = [
            "lembaga_penerima_bantuan_id" => (int)$lembagaPenerimaBantuanId,
            "no_proposal"                 => $latestProposal,
            "tahun"                       => $forms['tahun'],
            "status_proposal_id"          => (int)$status,
            "status_tanda_tangan_id"      => 0,
            "judul"                       => $forms['judul'],
            "tanggal_proposal"            => $forms['tanggal_proposal'],
            "deskripsi"                   => $forms['deskripsi'],
            "wilayah_id"                  => (int)$forms['wilayah_id'],
            "users_pic_id"                => $usersPic ? $usersPic->id : null,
            "stakeholder_id"              => (int)$stakeholderId,
            "dokument"                    => json_encode($fileNames),
            "jumlah_bantuan"              => $this->parseToDecimal($forms['jumlah_bantuan']),
            "jumlah_penerima_bantuan"     => $forms['jumlah_penerima_bantuan'],
            "program_kegiatan"            => $forms['program_kegiatan'],
            "created_by"                  => auth()->user()->id,
            "updated_by"                  => auth()->user()->id,
            "created_at"                  => now(),
            "updated_at"                  => now(),
            "tema_id"                     => (int)$forms['tema_id'] ?? null,
        ];

        DB::beginTransaction();

        try {
            // Insert Proposal
            $proposal = ProposalModels::create($propDatas);

            // Save Log
            $this->saveLog('proposal_tjsl', $proposal->id, "create new record status : " . ($statusString->status ?? ''), Auth::user()->id);

            DB::commit();
            return redirect()->route("tjsl.proposal.index")->with('success', 'Data saved successfully!!');
        } catch (\Exception $e) {
            DB::rollback();
            Log::error('Error create Proposal: ' . $e->getMessage());
            return redirect()->route("tjsl.proposal.index")->with('error', 'Something went wrong!');
        }
    }

    public function update(Request $request)
    {
        $forms      = $request->input('form');
        $id         = $request->input('id');
        $fileData   = $request->file('form');
        $status     = $request->input('status');
        $shDatas    = [];
        $propDatas  = [];
        $penyalursBantuan   = [];
        $penerimaBantuan    = [];
        $fileNames          = [];
        $stakeholder = [];

        if (empty($forms)) return;

        // Find the proposal to update
        $proposal = ProposalModels::find($id ?? 0);

        if (!$proposal) {
            return redirect()->route('tjsl.proposal.index')->with('error', 'Proposal not found!');
        }

        // Handle file uploads if any
        if (!empty($fileData)) {
            foreach ($fileData["dokumen_proposal"] as $key => $value) {
                $fileNames[] = $value->getClientOriginalName();
                $path = $value->storeAs('tjsl/uploads/proposal', $value->getClientOriginalName(), 'public');
            }
        } else {
            // If no new files, keep the old ones
            $fileNames = is_array($forms['dokumen_proposal']) ? $forms['dokumen_proposal'] : [];
        }

        // Status Information
        $statusString = StatusTJSL::find($status);
        $usersPicId = (empty($forms['email_pic_pt_smi'])) ? Auth::user() : User::where('email', $forms['email_pic_smi'])->first();

        // Saparate data Umum / Kementerian / DPR
        if ($forms['stakeholder_pengusul'] == 'umum') {
            $shDatas = [
                "id"    => $forms["nama_yayasan_lembaga_kelompok_penyalur"]["id"],
                "nama_yayasan_lembaga_kelompok_penyalur" => $forms['nama_yayasan_lembaga_kelompok_penyalur']["value"],
                "nama_pic" => $forms['nama_pic'],
                "nomor_kontak_pic" => $forms['nomor_kontak_pic'],
            ];
        }

        if ($forms['stakeholder_pengusul'] == 'kementerian') {
            $shDatas = [
                "id"    => 0,
                "kementerian" => $forms['kementerian'],
                "nama_pic_kementerian" => $forms['nama_pic_kementerian'],
                "nomor_kontak_kementerian" => $forms['nomor_kontak_kementerian'],
            ];
        }

        if ($forms['stakeholder_pengusul'] == 'dpr') {
            $shDatas = [
                "id"    => $forms["nama_lembaga_penyalur"]["id"],
                "komisi" => $forms['komisi'],
                "nama_anggota_pengusul" => $forms['nama_anggota_pengusul'],
                "fraksi" => $forms['fraksi'],
                "nama_lembaga_penyalur" => $forms['nama_lembaga_penyalur'],
                "nama_pic_dpr" => $forms['nama_pic_dpr'],
                "nomor_kontak_pic_dpr" => $forms['nomor_kontak_pic_dpr'],
            ];
        }

        // Prepare Stakeholder data
        if (!empty($shDatas)) {
            $stakeholder = [
                "id" => $shDatas['id'],
                "jenis" => $forms['stakeholder_pengusul'],
                "data" => $shDatas
            ];
        }

        // Prepare Proposal data
        $propDatas = [
            "tahun"                     => $forms['tahun'],
            "status_id"                 => $status,
            "status_tanda_tangan_id"    => 0,
            "judul"                     => $forms['judul_proposal'],
            "tema_id"                   => $forms['tema_proposal'],
            "tanggal_proposal"          => $forms['tanggal_proposal'],
            "deskripsi"                 => $forms['deskripsi_proposal'],
            "wilayah_id"                => $forms['wilayah'],
            "users_pic_id"              => $usersPicId->id,
            "jumlah_penerima_bantuan"   => $forms['jumlah_penerima_bantuan'],
            "dokument"                  => json_encode($fileNames),
            "updated_by"                => auth()->user()->id,
            "updated_at"                => now(),
        ];

        // Prepare Lembaga Penyalur Bantuan data
        if (!empty($forms['nama_lembaga_penyalur_bantuan']["value"])) {
            $penyalursBantuan = [
                "proposal_id" => $proposal->id,
                "nama" => $forms['nama_lembaga_penyalur']["value"],
                "nib" => $forms['nib_lembaga_penyalur_bantuan'],
                "npwp" => $forms['npwp_lembaga_penyalur_bantuan'],
                "email" => $forms['email_lembaga_penyalur_bantuan'],
                "master_lembaga_penyaluran_bantuan_id" => $forms['nama_lembaga_penyalur_bantuan']["id"],
                "updated_by" => auth()->user()->id,
                "updated_at" => now(),
            ];
        }

        // Prepare Lembaga Penerima Bantuan data
        foreach ($forms["lembaga_penerima_bantuan"] as $key => $value) {
            if (empty($value["value"])) continue;
            $penerimaBantuan[] = [
                "proposal_id" => $proposal->id,
                "nama" => $value["value"],
                "master_lembaga_penerima_bantuan_id" => $value["id"],
                "updated_by" => auth()->user()->id,
                "updated_at" => now(),
            ];
        }

        DB::beginTransaction();

        try {
            // Update or create Stakeholder
            if (!empty($stakeholder)) {
                if ($stakeholder['id'] == 0) {
                    $stakholderId = Stakeholder::create([
                        "jenis" => $stakeholder['jenis'],
                        "data" => json_encode($stakeholder['data'])
                    ]);
                } else {
                    $stakholderId = Stakeholder::find($stakeholder['id']);
                    if ($stakholderId) {
                        $stakholderId->jenis = $stakeholder['jenis'];
                        $stakholderId->data = json_encode($stakeholder['data']);
                        $stakholderId->save();
                    } else {
                        throw new \Exception("Stakeholder not found.");
                    }
                }
                $propDatas['stakeholder_id'] = $stakholderId->id;
            }

            // Update Proposal
            $proposal->update($propDatas);

            // Update or create Lembaga Penyalur Bantuan
            if (!empty($penyalursBantuan)) {
                ProposalLembagaPenyalur::updateOrCreate(
                    ['proposal_id' => $proposal->id],
                    $penyalursBantuan
                );
            }

            // Delete old Lembaga Penerima Bantuan and insert new ones
            ProposalLembagaPenerima::where('proposal_id', $proposal->id)->delete();
            foreach ($penerimaBantuan as $value) {
                ProposalLembagaPenerima::create(array_merge($value, [
                    "created_by" => auth()->user()->id,
                    "created_at" => now(),
                ]));
            }

            // Save Log
            $this->saveLog('proposal_tjsl', $proposal->id, "update record status : " . ($statusString->status ?? ''), Auth::user()->id);

            DB::commit();
            return redirect()->route("tjsl.proposal.index")->with('success', 'Data updated successfully!');
        } catch (\Exception $e) {
            DB::rollback();
            Log::error('Error update Proposal: ' . $e->getMessage());
            return redirect()->route("tjsl.proposal.index")->with('error', 'Something went wrong!');
        }
    }

    public function delete($id)
    {
        $proposal = ProposalModels::find($id);

        if (!$proposal) return;

        DB::beginTransaction();
        try {
            // Stakeholder
            $stakeholder = Stakeholder::find($proposal->stakeholder_id);

            if ($stakeholder) {
                $stakeholder->delete();
            }

            // Delete Lembaga Penyalur
            ProposalLembagaPenyalur::where('proposal_id', $id)->delete();

            // Delete Lembaga Penerima
            ProposalLembagaPenerima::where('proposal_id', $id)->delete();

            // Delete Proposal
            $proposal->delete();

            DB::commit();

            return true;
        } catch (\Exception $e) {
            DB::rollback();
            Log::error('Error deleting proposal: ' . $e->getMessage());
            return false;
        }
    }

    public function changeStatusProposal($id, $status)
    {
        $id = $id; //$request->input('id');
        $status = $status; //$request->input('status');

        if (empty($id) || empty($status)) return;

        DB::beginTransaction();

        try {
            // Update the proposal status
            $proposal = ProposalModels::find($id);
            if (!$proposal) return;

            $proposal->status_proposal_id = $status;
            $proposal->save();

            // Save Log
            $saveLog = $this->saveLog('proposal_tjsl', $id, "change status proposal", Auth::user()->id);

            DB::commit();
            return "success";
        } catch (\Exception $e) {
            DB::rollback();
            Log::error('Error changing proposal status: ' . $e->getMessage());
            return "failed";
        }
    }

    public function getHistoryLogs($id)
    {
        $query = LogHistoryTjsl::where('ids_primary_module', $id)->where("modules", "proposal_tjsl")->orderBy("created_at", "DESC")->get();

        return [
            'data' => $query
        ];
    }

    public function download($id)
    {
        // Find data
        $search = ProposalModels::find($id);
        $curUser = Auth::user();
        $fileNotExist = [];

        if (empty($search)) return redirect()->route("tjsl.proposal.index")->with('error', 'Data not found!');

        // Check if file exist
        $files = json_decode($search->dokument);

        if (empty($files)) return redirect()->route("tjsl.proposal.index")->with('error', 'No file can be downloaded!');
        // dd($files);
        foreach ($files as $key => $file) :

            // Check if exist files
            $fullPath = public_path('storage/tjsl/uploads/proposal/' . $file);

            if (!File::exists($fullPath)) :
                $fileNotExist[] = $file;
            endif;

        endforeach;

        if (count($fileNotExist) === count($files)) return redirect()->route("tjsl.proposal.index")->with('error', 'No file can be downloaded!');

        // Create a new zip file
        $zip = new ZipArchive();
        $zipFileName = 'proposal_' . $search->nama_file_assessment . '.zip';
        $zipFilePath = storage_path('app/public/' . $zipFileName);

        if ($zip->open($zipFilePath, ZipArchive::CREATE) !== TRUE) {
            return redirect()->route("tjsl.proposal.index")->with('error', 'Failed to create zip file!');
        }

        // Add files to the zip archive
        foreach ($files as $file) {
            // Get the full path to the file in public/storage/uploads
            $fullPath = public_path('storage/tjsl/uploads/proposal/' . $file);

            // Add file to the zip with its base name (without the full path)
            $zip->addFile($fullPath, basename($fullPath));
        }

        // Close the zip file
        $zip->close();

        $saveLog = $this->saveLog('proposal_tjsl', $id, "download dokumen proposal", $curUser->id);

        // Create logs
        $this->auditCustomLog(ProposalModels::class, "Download", $id);

        // Return the zip file as a download response
        return response()->download($zipFilePath)->deleteFileAfterSend(true);
    }

    public function takeover($id)
    {
        $proposal = ProposalModels::find($id);

        if (!$proposal) return;

        DB::beginTransaction();
        try {
            // Update the proposal with the new user ID
            $proposal->users_pic_id = Auth::user()->id;
            $proposal->save();

            // Save Log
            $saveLog = $this->saveLog('proposal_tjsl', $id, "takeover proposal", Auth::user()->id);

            DB::commit();
            return true;
        } catch (\Exception $e) {
            DB::rollback();
            Log::error('Error taking over proposal: ' . $e->getMessage());
            return false;
        }
    }

    public function getStakeHolderList(Request $request)
    {
        $jenis = $request->input('sectionMap');

        if (empty($jenis)) {
            return response()->json([]);
        }

        // Map jenis to column
        $columnMap = [
            1 => 'nama_pengusul',
            2 => 'nama_pengusul',
            3 => 'nama_pengusul',
            4 => 'nama_lembaga',
            5 => 'nama_pemda',
            6 => 'nama_lembaga',
            7 => 'nama_lembaga',
            8 => 'nama_pengusul',
            9 => 'nama_pengusul',
        ];

        $results = [];

        if (isset($columnMap[$jenis])) {
            $column = $columnMap[$jenis];
        } else {
            $column = 'nama_pengusul';
        }

        // Example: fetch from Stakeholder table, adjust as needed
        $results = Stakeholder::select(['id', "$column as value"])
            ->whereNotNull($column)
            ->where('jenis_stakeholder_id', $jenis)
            ->get()
            ->map(function ($item) {
                return [
                    'id' => $item->id,
                    'value' => $item->value,
                ];
            })
            ->toArray();

        return response()->json($results);
    }

    public function stakeholderDetail($id)
    {
        $stakeholder = Stakeholder::find($id);

        if (!$stakeholder) {
            return response()->json(['error' => 'Stakeholder not found'], 404);
        }


        return response()->json([
            'nama_partai' => $stakeholder->partai ? $stakeholder->partai->nama : null,
            'komisi' => $stakeholder->komisi,
            'nama_narahubung' => $stakeholder->nama_narahubung,
            'nomor_kontak_narahubung' => $stakeholder->nomor_kontak_narahubung,
            'email_narahubung' => $stakeholder->email_narahubung,
            'nama_wilayah' => $stakeholder->nama_wilayah,
            'jabatan' => $stakeholder->jabatan,
            'nama_lembaga' => $stakeholder->nama_lembaga,
            'nama_pengusul' => $stakeholder->nama_pengusul,
            'nama_pemda' => $stakeholder->nama_pemda,
        ]);
    }


    public function getLdapUser(Request $request)
    {
        $q = $request->query('q');
        return $this->searchEmail($q);
    }

    public function getLembagaPenerimaDetail($id)
    {
        $lembaga = LembagaPenerimaBantuan::find($id);

        if (!$lembaga) {
            return response()->json(['error' => 'Not found'], 404);
        }

        return response()->json([
            'id' => $lembaga->id,
            'nama_pic' => $lembaga->nama_pic,
            'email' => $lembaga->email,
            'alamat' => $lembaga->alamat,
            'npwp' => $lembaga->npwp,
            'nib' => $lembaga->nib,
        ]);
    }
}
