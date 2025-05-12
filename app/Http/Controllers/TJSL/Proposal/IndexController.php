<?php

namespace App\Http\Controllers\TJSL\Proposal;

use App\Domain\TJSL\LogHistory\Models\LogHistoryTjsl;
use App\Domain\TJSL\LogHistory\Traits\LogHistoryTjslTraits;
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

    public function index()
    {

        return Inertia::render('TJSL/Proposal/Index', [
            'active' => 'proposal',
        ]);
    }

    public function list_allTask(Request $request)
    {
        $query = ProposalModels::query()
            ->select(['proposal_tjsl.id', 'tahun', 'nomor_proposal', 'pl.nama', 'judul', 'u.name as nama_pic', 'tanggal_proposal', 'st.status'])
            ->join('proposal_list_lembaga_penyalur_bantuan_tjsl as pl', 'pl.proposal_id', '=', 'proposal_tjsl.id')
            ->join('users as u', 'u.id', '=', 'proposal_tjsl.users_pic_id')
            ->join('status_tjsl as st', 'st.id', '=', 'proposal_tjsl.status_id');

        // Filter by search term if provided
        if ($request->has('search') || !empty($request->input("search"))) {

            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('nomor_proposal', 'like', '%' . $search . '%')
                    ->orWhere('pl.nama', 'like', '%' . $search . '%')
                    ->orWhere('judul', 'like', '%' . $search . '%')
                    ->orWhere('u.name', 'like', '%' . $search . '%')
                    ->orWhere('tanggal_proposal', 'like', '%' . $search . '%')
                    ->orWhere("st.status", 'like', '%' . $search . '%');
            });
        }

        // Filter by year if provided
        if ($request->has('year') && !empty($request->input('year'))) {

            $query->where('tahun', $request->input('year'));
        }

        // Filter by status if provided
        if ($request->has('status') && !empty($request->input('status'))) {
            $query->where('proposal_tjsl.status_id', $request->input('status'));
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
            ->select(['proposal_tjsl.id', 'tahun', 'nomor_proposal', 'pl.nama', 'judul', 'u.name as nama_pic', 'tanggal_proposal', 'st.status'])
            ->join('proposal_list_lembaga_penyalur_bantuan_tjsl as pl', 'pl.proposal_id', '=', 'proposal_tjsl.id')
            ->join('users as u', 'u.id', '=', 'proposal_tjsl.users_pic_id')
            ->join('status_tjsl as st', 'st.id', '=', 'proposal_tjsl.status_id');

        // Filter by search term if provided
        if ($request->has('search') || !empty($request->input("search"))) {

            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('nomor_proposal', 'like', '%' . $search . '%')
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
            $query->where('proposal_tjsl.status_id', $request->input('status'));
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

    public function detail($id)
    {
        $proposal = ProposalModels::with([
            'ProposalLembagaPenyalur',
            'ProposalLembagaPenerima',
            'Wilayah',
            'Status',
            'Stakeholder',
        ])->find($id);

        if (!$proposal) {
            return redirect()->route('tjsl.proposal.index')->with('error', 'Proposal not found.');
        }

        // Render the detail view with the proposal data
        $renderStakeholder = json_decode($proposal->Stakeholder->data, true);

        $render = [
            "id" => $proposal->id,
            "status" => $proposal->Status->status,
            "stakeholder" => $proposal->Stakeholder->jenis,
            "stakeholder_nama_yayasan" => "",
            "stakeholder_nama_pic" => "",
            "stakeholder_nomor_kontak" => "",
            "nomor_proposal" => $proposal->nomor_proposal,
            "tahun_proposal" => $proposal->tahun,
            "judul_proposal" => $proposal->judul,
            "tema_proposal" => $proposal->tema->tema,
            "deskripsi_proposal" => $proposal->deskripsi,
            "wilayah" => $proposal->Wilayah->nama,
            "jumlah_penerima_bantuan" => $proposal->jumlah_penerima_bantuan,
            "email_pic" => $proposal->users->email,
            "nama_pic_pt_smi" => $proposal->users->name,
            "dokument" => (empty($proposal->dokument)) ? "" : implode(";", json_decode($proposal->dokument)),
            "tanggal_proposal" => Carbon::parse($proposal->tanggal_proposal)->format('d-m-Y'),
            "nama_lembaga_penyalur_bantuan" => $proposal->ProposalLembagaPenyalur->nama,
            "email_lembaga_penyalur_bantuan" => $proposal->ProposalLembagaPenyalur->email,
            "nama_lembaga_penerima_bantuan" => implode(";", $proposal->ProposalLembagaPenerima->pluck('nama')->toArray()),
        ];

        if ($proposal->Stakeholder->jenis == "umum") :
            $render["stakeholder_nama_yayasan"] = $renderStakeholder['nama_yayasan_lembaga_kelompok_penyalur'];
            $render["stakeholder_nama_pic"] = $renderStakeholder['nama_pic'];
            $render["stakeholder_nomor_kontak"] = $renderStakeholder['nomor_kontak_pic'];
        endif;

        if ($proposal->Stakeholder->jenis == "kementerian") :
            $render["stakeholder_nama_yayasan"] = $renderStakeholder['kementerian'];
            $render["stakeholder_nama_pic"] = $renderStakeholder['nama_pic_kementerian'];
            $render["stakeholder_nomor_kontak"] = $renderStakeholder['nomor_kontak_kementerian'];
        endif;

        if ($proposal->Stakeholder->jenis == "dpr") :
            $render["stakeholder_nama_yayasan"] = $renderStakeholder['nama_lembaga_penyalur'];
            $render["stakeholder_nama_pic"] = $renderStakeholder['nama_pic_dpr'];
            $render["stakeholder_nomor_kontak"] = $renderStakeholder['nomor_kontak_pic_dpr'];
        endif;

        return Inertia::render('TJSL/Proposal/Detail', [
            'active' => 'proposal',
            'proposal' => $render, // <-- pass proposal data as prop
        ]);
    }

    public function Edit($id)
    {
        return Inertia::render('TJSL/Proposal/Edit', [
            'active' => 'proposal',
        ]);
    }

    public function create()
    {
        // Get Wilayah List
        $wilayah = Wilayah::get(['id as value', 'nama as label'])->toArray();

        // Get Tema List
        $tema = Tema::get(['id as value', 'tema as label'])->toArray();

        $uniqueCode = $this->generateProposalCode();

        return Inertia::render('TJSL/Proposal/Create', [
            'active' => 'proposal',
            'wilayah' => $wilayah,
            'tema' => $tema,
            'curentYear' => date('Y'),
            'uniqueCode' => $uniqueCode,
        ]);
    }

    public function store(Request $request)
    {

        $forms      = $request->input('form');
        $fileData   = $request->file('form');
        $status     = $request->input('status');
        $shDatas    = [];
        $propDatas  = [];
        $penyalursBantuan   = [];
        $penerimaBantuan    = [];
        $fileNames          = [];
        $latestProposal     = $this->generateProposalCode();

        if (empty($forms) && empty($fileData)) return;

        if (!empty($fileData)):

            foreach ($fileData["dokumen_proposal"] as $key => $value) :
                $fileNames[] = $value->getClientOriginalName();
                $path = $value->storeAs('tjsl/uploads/proposal', $value->getClientOriginalName(), 'public'); // Store in the public/uploads directory
            endforeach;

        endif;

        // Status Information
        $statusString = StatusTJSL::find($status);

        // Saparate data Umum / Kementerian / DPR
        if ($forms['stakeholder_pengusul'] == 'umum') :
            $shDatas = [
                "id"    => $forms["nama_yayasan_lembaga_kelompok_penyalur"]["id"],
                "nama_yayasan_lembaga_kelompok_penyalur" => $forms['nama_yayasan_lembaga_kelompok_penyalur']["value"],
                "nama_pic" => $forms['nama_pic'],
                "nomor_kontak_pic" => $forms['nomor_kontak_pic'],
            ];
        endif;

        if ($forms['stakeholder_pengusul'] == 'kementerian') :
            $shDatas = [
                "id"    => 0,
                "kementerian" => $forms['kementerian'],
                "nama_pic_kementerian" => $forms['nama_pic_kementerian'],
                "nomor_kontak_kementerian" => $forms['nomor_kontak_kementerian'],
            ];
        endif;

        if ($forms['stakeholder_pengusul'] == 'dpr') :
            $shDatas = [
                "id"    => $forms["nama_lembaga_penyalur"]["id"],
                "komisi" => $forms['komisi'],
                "nama_anggota_pengusul" => $forms['nama_anggota_pengusul'],
                "fraksi" => $forms['fraksi'],
                "nama_lembaga_penyalur" => $forms['nama_lembaga_penyalur'],
                "nama_pic_dpr" => $forms['nama_pic_dpr'],
                "nomor_kontak_pic_dpr" => $forms['nomor_kontak_pic_dpr'],
            ];
        endif;

        // Prepare Stakeholder data
        $stakeholder = [
            "id" => $shDatas['id'],
            "jenis" => $forms['stakeholder_pengusul'],
            "data" => $shDatas
        ];

        // Prepare Proposal data
        $propDatas = [
            "nomor_proposal"            => $latestProposal,
            "tahun"                     => $forms['tahun'],
            "status_id"                 => $status,
            "status_tanda_tangan_id"    => 0,
            "judul"                     => $forms['judul_proposal'],
            "tema_id"                   => $forms['tema_proposal'],
            "tanggal_proposal"          => $forms['tanggal_proposal'],
            "deskripsi"                 => $forms['deskripsi_proposal'],
            "wilayah_id"                => $forms['wilayah'],
            "users_pic_id"              => 1,
            "stakeholder_id"            => 0,
            "jumlah_penerima_bantuan"   => $forms['jumlah_penerima_bantuan'],
            "dokument"                   => json_encode($fileNames),
            "created_by"                => auth()->user()->id,
            "updated_by"                => auth()->user()->id,
            "created_at"                => now(),
            "updated_at"                => now(),
        ];

        // Prepare Lembaga Penyalur Bantuan data
        $penyalursBantuan = [
            "proposal_id" => 0,
            "nama" => $forms['nama_lembaga_penyalur_bantuan']["value"],
            "nib" => $forms['nib_lembaga_penyalur_bantuan'],
            "npwp" => $forms['npwp_lembaga_penyalur_bantuan'],
            "email" => $forms['email_lembaga_penyalur_bantuan'],
            "master_lembaga_penyaluran_bantuan_id" => $forms['nama_lembaga_penyalur_bantuan']["id"],
            "created_by" => auth()->user()->id,
            "updated_by" => auth()->user()->id,
            "created_at" => now(),
            "updated_at" => now(),
        ];

        // Prepare Lembaga Penerima Bantuan data
        foreach ($forms["lembaga_penerima_bantuan"] as $key => $value) :

            if (empty($value["value"])) continue;

            $penerimaBantuan[] = [
                "proposal_id" => 0,
                "nama" => $value["value"],
                "master_lembaga_penerima_bantuan_id" => $value["id"],
                "created_by" => auth()->user()->id,
                "updated_by" => auth()->user()->id,
                "created_at" => now(),
                "updated_at" => now(),
            ];

        endforeach;

        DB::beginTransaction();

        try {

            // Make Stakeholder first if the stakeholder is not exist
            if ($stakeholder['id'] == 0) :
                $stakholderId = Stakeholder::create([
                    "jenis" => $stakeholder['jenis'],
                    "data" => json_encode($stakeholder['data']) // <-- encode as JSON
                ]);
            else :
                $stakholderId = Stakeholder::find($stakeholder['id']);
                if (!$stakholderId) {
                    throw new \Exception("Stakeholder not found.");
                }
            endif;

            $propDatas['stakeholder_id'] = $stakholderId->id;

            // Insert Proposal
            $proposal = ProposalModels::create($propDatas);

            // Insert Lembaga Penyalur Bantuan
            $penyalursBantuan['proposal_id'] = $proposal->id;
            $penyalurBantuanSave = ProposalLembagaPenyalur::create($penyalursBantuan);

            // Insert Lembaga Penerima Bantuan
            foreach ($penerimaBantuan as $key => $value) :
                ProposalLembagaPenerima::create([
                    "proposal_id" => $proposal->id,
                    "nama" => $value["nama"],
                    "master_lembaga_penerima_bantuan_id" => $value["master_lembaga_penerima_bantuan_id"],
                    "created_by" => auth()->user()->id,
                    "updated_by" => auth()->user()->id,
                    "created_at" => now(),
                    "updated_at" => now(),
                ]);
            endforeach;

            // Save Log
            $saveLog = $this->saveLog('proposal_tjsl', $proposal->id, "create new record status : " . $statusString->status, Auth::user()->id);

            DB::commit();
            return redirect()->route("tjsl.proposal.index")->with('success', 'Data saved successfully!!');
        } catch (\Exception $e) {
            DB::rollback();

            Log::error('Error create Proposal: ' . $e->getMessage());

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

    public function getStakeHolderList($jenis)
    {
        return [];
    }

    public function getLembagaPenyalurBantuan(Request $request)
    {
        return [];
    }

    public function getLembagaPenerimaBantuan()
    {
        return [];
    }

    public function getLdapUser(Request $request)
    {
        $q = $request->query('q');
        return $this->searchEmail($q);
    }
}
