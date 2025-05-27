<?php

namespace App\Http\Controllers\TJSL\FSA;

use App\Domain\TJSL\MasterData\Models\FSA;
use App\Domain\TJSL\LogHistory\Models\LogHistoryTjsl;
use App\Domain\TJSL\MasterData\Models\Proposal;
use App\Domain\TJSL\LogHistory\Traits\LogHistoryTjslTraits;
use App\Domain\TJSL\MasterData\Models\Tema;
use App\Domain\TJSL\MasterData\Models\LembagaPenerimaBantuan;
use App\Domain\TJSL\MasterData\Models\ProposalLembagaPenerima;
use App\Domain\TJSL\MasterData\Models\MasterLembagaPenyalur;
use App\Domain\TJSL\MasterData\Models\LembagaPenyalurPenerimaBantuanList;
use App\Domain\TJSL\MasterData\Models\FSA as FSAModels;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Carbon\Carbon;
use ZipArchive;
use Illuminate\Support\Facades\File;

class IndexController extends Controller
{
    use LogHistoryTjslTraits;
    public function index()
    {
        return Inertia::render('TJSL/MasterData/FSA/Index');
    }
    public function list(Request $request)
    {
    $query = DB::table('form_survey_awal_tjsl as form')
        ->leftJoin('proposal_tjsl as proposal', 'form.proposal_id', '=', 'proposal.id')
        ->leftJoin('lembaga_penerima_bantuan_tjsl as lembaga', 'proposal.lembaga_penerima_bantuan_id', '=', 'lembaga.id')
        ->leftJoin('tema_tjsl as t','proposal.tema_id','=','t.id')
        //->leftJoin('status_tjsl as st', 'form_survey_awal_tjsl.status_proposal_id', '=', 'st.id')
        ->leftJoin('status_tjsl as st', 'form.status_id', '=', 'st.id') // tambahkan join ini
        ->select(
            'form.id',
            'proposal.tahun',
            'proposal.no_proposal as nomor_proposal',
            'lembaga.nama',
            'form.tanggal_fsa',
            'form.jumlah_bantuan_diajukan as jumlah_bantuan',
            'lembaga.nama_pic as pic_pt_smi',
            //'st.status as status',
            'st.status as status',
            't.tema as tema',
        );

    // Filter by search term if provided
    if ($request->has('search') && !empty($request->input("search"))) {
        $search = $request->input('search');
        $query->where(function ($q) use ($search) {
            $q->where('proposal.tahun', 'like', '%' . $search . '%')
                ->orWhere('proposal.no_proposal', 'like', '%' . $search . '%')
                ->orWhere('lembaga.nama', 'like', '%' . $search . '%')
                ->orWhere('form.tanggal_fsa', 'like', '%' . $search . '%')
                ->orWhere('form.jumlah_bantuan_diajukan', 'like', '%' . $search . '%')
                ->orWhere('lembaga.nama_pic', 'like', '%' . $search . '%');
        });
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
        $query->orderBy('form.updated_at', "DESC");
    }
    $data = $query->paginate($request->get('per_page', 10));
    return [
        'data' => $data
    ];
}

    public function create()
            {
              $proposals = Proposal::join('form_survey_awal_tjsl', 'form_survey_awal_tjsl.proposal_id', '=', 'proposal_tjsl.id')
                ->whereNull('proposal_tjsl.deleted_at')
                ->select('proposal_tjsl.id as proposal_id', 'proposal_tjsl.no_proposal as no_proposal')
                ->groupBy('proposal_tjsl.no_proposal', 'proposal_tjsl.id')
                ->get();

                $dataProposals = [];
                foreach ($proposals as $value) {
                    $dataProposals[] = [
                        "id" => $value->proposal_id,
                        "no_proposal" => $value->no_proposal,
                    ];
                }

                return Inertia::render('TJSL/MasterData/FSA/Create', [
                    "proposals" => $dataProposals,
                ]);
            }


    public function getDataProposal(Request $request)
    {
    $proposal_id = $request->input("proposal_id");
    $proposal = Proposal::with(['lembagaPenerimaBantuan', 'tema'])->find($proposal_id);

    if (!$proposal) {
        return response()->json(['error' => 'Proposal not found'], 404);
    }

    return response()->json([
        "tahun" => $proposal->tahun,
        "no_proposal" => $proposal->no_proposal,
        "program_kegiatan" => $proposal->program_kegiatan,
        "nama" => $proposal->lembagaPenerimaBantuan->nama ?? '',
        "nama_pic" => $proposal->lembagaPenerimaBantuan->nama_pic ?? '',
        "tema" => $proposal->tema->tema ?? '',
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
    // Jika multiple file
    if (is_array($fileData)) {
        foreach ($fileData as $file) {
            $fileNames[] = $file->getClientOriginalName();
            $file->storeAs('tjsl/uploads/fsa', $file->getClientOriginalName(), 'public');
        }
    } else {
        // Jika single file
        $fileNames[] = $fileData->getClientOriginalName();
        $fileData->storeAs('tjsl/uploads/fsa', $fileData->getClientOriginalName(), 'public');
    }
}
        $status_tjsl = DB::table('status_tjsl')->where('status', $status)->first();
        if ($status_tjsl) {
            $status_id = $status_tjsl->id;
        } else {
            // Handle the case where the status is not found
            return redirect()->route("tjsl.fsa.index")->with('error', 'Status not found!');
        }        
        $proposal_tjsl = DB::table('proposal_tjsl')->where('id', $proposal)->first();
        if ($proposal_tjsl) {
            $proposal_id = $proposal_tjsl->id;
        } else {
            // Handle the case where the status is not found
            return redirect()->route("tjsl.fsa.index")->with('error', 'nomor proposal not found!');
        }

        $save_data = [
            'proposal_id'            => $proposal_id,
            'tanggal_fsa'            => Carbon::parse($formData["tanggal_fsa"])->format('Y-m-d'),
            'jumlah_bantuan_diajukan' => (int) str_replace('.','', $formData['jumlah_bantuan_diajukan']),
            'tahapan'                => $formData['tahapan'],
            'dokument'               => json_encode($fileNames ?? []),
            'created_by'            => $curUser->id,
            'updated_by'            => $curUser->id,
            'created_at'            => Carbon::now(),
            'updated_at'            => Carbon::now(),
            'status_id'             => $status_id,
        ];

        DB::beginTransaction();

        try {
            // Save data
            $create = FSA::create($save_data);
            

            // Save Log
            $saveLog = $this->saveLog('form_survey_awal_tjsl', $create->id, "create new record status : " . $status, $curUser->id);


            DB::commit();

            return redirect()->route("tjsl.fsa.index")->with('success', 'Data saved successfully!!');
        } catch (\Throwable $th) {
            DB::rollBack();

            Log::error('Error create Form Survey Awal: ' . $th->getMessage());

            return redirect()->route("tjsl.fsa.index")->with('error', 'Something went wrong!');
        }
    }


     public function getHistoryLogs($id)
    {
        $query = LogHistoryTjsl::where('ids_primary_module', $id)->where("modules", "form_survey_awal_tjsl")->orderBy("created_at", "DESC")->get();

        return [
            'data' => $query
        ];
    }


    

       public function detail($id)
    {
        if (empty($id)) :
            return redirect()->route("tjsl.fsa.index");
        endif;

        // Get Detail FSA
        $details = FSA::with(['proposal.lembagaPenerimaBantuan','proposal.tema','status'])
        ->where("id", $id)->first();

        if (empty($details)) :
            return redirect()->route("tjsl.fsa.index");
        endif;

        // Create logs
        $this->auditCustomLog(FSA::class, "Open Detail Tab", $id);

        return Inertia::render("TJSL/MasterData/FSA/Detail", [
            "details" => $details
        ]);
    }

    public function delete($id)
    {
        $checkExist = FSA::find($id);

        if (empty($checkExist)) return;

        DB::beginTransaction();

        try {

            $checkExist->delete();
            $this->deleteLog("form_awal_tjsl", $id);
            DB::commit();

            return true;
        } catch (\Throwable $th) {
            DB::rollBack();

            Log::error('Error delete Form Survey Awal: ' . $th->getMessage());
            return false;
        }
    }

    public function download($id)
    {
        // Find data
        $search = FSAModels::find($id);
        $curUser = Auth::user();
        $fileNotExist = [];

        if (empty($search)) return redirect()->route("tjsl.fsa.index")->with('error', 'Data not found!');

        // Check if file exist
        $files = json_decode($search->dokument);

        if (empty($files)) return redirect()->route("tjsl.fsa.index")->with('error', 'No file can be downloaded!');
        // dd($files);
        foreach ($files as $key => $file) :

            // Check if exist files
            $fullPath = public_path('storage/tjsl/uploads/fsa/' . $file);

            if (!File::exists($fullPath)) :
                $fileNotExist[] = $file;
            endif;

        endforeach;

        if (count($fileNotExist) === count($files)) return redirect()->route("tjsl.proposal.index")->with('error', 'No file can be downloaded!');

        // Create a new zip file
        $zip = new ZipArchive();
        $zipFileName = 'fsa_' . $search->nama_file_assessment . '.zip';
        $zipFilePath = storage_path('app/public/' . $zipFileName);

        if ($zip->open($zipFilePath, ZipArchive::CREATE) !== TRUE) {
            return redirect()->route("tjsl.fsa.index")->with('error', 'Failed to create zip file!');
        }

        // Add files to the zip archive
        foreach ($files as $file) {
            // Get the full path to the file in public/storage/uploads
            $fullPath = public_path('storage/tjsl/uploads/fsa/' . $file);

            // Add file to the zip with its base name (without the full path)
            $zip->addFile($fullPath, basename($fullPath));
        }

        // Close the zip file
        $zip->close();

        $saveLog = $this->saveLog('form_survey_awal_tjsl', $id, "download dokumen proposal", $curUser->id);

        // Create logs
        $this->auditCustomLog(FSAModels::class, "Download", $id);

        // Return the zip file as a download response
        return response()->download($zipFilePath)->deleteFileAfterSend(true);
    }

}

