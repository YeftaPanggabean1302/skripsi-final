<?php

namespace App\Http\Controllers\TJSL\FSA;

use App\Domain\TJSL\MasterData\Models\FSA;
use App\Domain\TJSL\LogHistory\Models\LogHistoryTjsl;
use App\Domain\TJSL\MasterData\Models\Proposal;
use App\Domain\TJSL\LogHistory\Traits\LogHistoryTjslTraits;
use App\Domain\TJSL\MasterData\Models\FSA as FSAModels;
use App\Domain\TJSL\MasterData\Models\SurveyTjsl as SurveyTjsl;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Carbon\Carbon;
use ZipArchive;
use Illuminate\Support\Facades\File;
use PDO;
use App\Domain\IAM\Models\User;

class IndexController extends Controller
{
    use LogHistoryTjslTraits;
    public function index()
    {
        return Inertia::render('TJSL/MasterData/FSA/Index');
    }
    public function list(Request $request)
    {
   $curUser = Auth::user();
    $query = DB::table('form_survey_awal_tjsl as form')
        ->leftJoin('proposal_tjsl as proposal', 'form.proposal_id', '=', 'proposal.id')
        ->leftJoin('lembaga_penerima_bantuan_tjsl as lembaga', 'proposal.lembaga_penerima_bantuan_id', '=', 'lembaga.id')
        ->leftJoin('tema_tjsl as t','proposal.tema_id','=','t.id')
        ->leftJoin('status_tjsl as st', 'form.status_id', '=', 'st.id') 
        ->leftJoin('users as pic_smi', 'proposal.users_pic_id', '=', 'pic_smi.id')
        ->select(
            'form.id',
            'proposal.tahun',
            'proposal.no_proposal as nomor_proposal',
            'pic_smi.name as pic_pt_smi',
            'form.tanggal_fsa',
            'form.jumlah_bantuan_diajukan as jumlah_bantuan',
            'lembaga.nama',
            'st.status as status',
            't.tema as tema',
        )
        ->whereNull('form.deleted_at')
        ->where('proposal.users_pic_id', $curUser->id);
            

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
    // Filter by PIC 
    if ($request->has('pic') && !empty($request->input('pic'))) {

    $query->where('proposal.users_pic_id', $request->input('pic'));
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
        
    $curUser = Auth::user();
    $proposals = Proposal::whereNull('deleted_at')
        ->where('status_proposal_id', 5)
        ->where('users_pic_id', $curUser->id) 
        ->whereNotExists(function ($query) {
            $query->select(DB::raw(1))
                ->from('form_survey_awal_tjsl')
                ->whereRaw('form_survey_awal_tjsl.proposal_id = proposal_tjsl.id')
                ->whereNull('form_survey_awal_tjsl.deleted_at');
        })
        ->select('id', 'no_proposal')
        ->get();

            $dataProposals = [];
            foreach ($proposals as $value) {
                $dataProposals[] = [
                "id" => $value->id,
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
    $proposal = Proposal::with(['lembagaPenerimaBantuan', 'tema','users'])->find($proposal_id);

    if (!$proposal) {
        return response()->json(['error' => 'Proposal not found'], 404);
    }

    return response()->json([
        "tahun" => $proposal->tahun,
        "no_proposal" => $proposal->no_proposal,
        "program_kegiatan" => $proposal->program_kegiatan,
        "nama" => $proposal->lembagaPenerimaBantuan->nama ?? '',
        "nama_pic" => $proposal->users->name??'',
        "tema" => $proposal->tema->tema ?? '',
        "jumlah_bantuan"=>$proposal->jumlah_bantuan,
    ]);
    }   
    
    public function store(Request $request)
    {
        $formData   = $request->input('form');
        $fileData   = $request->file('form.dokument');
        $proposal   = $formData['proposal_id'] ?? null;
        $users_pic_id = $formData['users_pic_id'] ?? null;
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
            $jumlah_bantuan_diajukan = $proposal_tjsl->jumlah_bantuan;
        } else {
            // Handle the case where the status is not found
            return redirect()->route("tjsl.fsa.index")->with('error', 'nomor proposal not found!');
        }
        Log::info('Proposal jumlah_bantuan:', ['jumlah_bantuan' => $proposal_tjsl->jumlah_bantuan]);
        $save_data = [
            'proposal_id'            => $proposal_id,
            'users_pic_id'           => $users_pic_id,
            'tanggal_fsa' => !empty($formData["tanggal_fsa"])
                            ? Carbon::parse($formData["tanggal_fsa"])->format('Y-m-d')
                            : null,
            'jumlah_bantuan_diajukan'=> $jumlah_bantuan_diajukan,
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
              SurveyTjsl::create([
        'fsa_id'           => $create->id,
        'tanggal_survey'   => !empty($formData["tanggal_survey"])
                            ? Carbon::parse($formData["tanggal_survey"])->format('Y-m-d')
                            : null,
        'lokasi_alamat'    => $formData['lokasi_alamat'] ?? '',
        'lokasi_longitude' => $formData['lokasi_longitude'] ?? '',
        'lokasi_latitude'  => $formData['lokasi_latitude'] ?? '',
        'dokumen'          => implode(',', $fileNames ?? []),
    ]);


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

    public function edit($id)
<<<<<<< Updated upstream
=======
    {
        if (empty($id)) {
                return redirect()->route("tjsl.fsa.index");
            }
            $details = DB::table('form_survey_awal_tjsl as form')
                ->leftJoin('proposal_tjsl as proposal', 'form.proposal_id', '=', 'proposal.id')
                ->leftJoin('lembaga_penerima_bantuan_tjsl as lembaga', 'proposal.lembaga_penerima_bantuan_id', '=', 'lembaga.id')
                ->leftJoin('tema_tjsl as tema', 'proposal.tema_id', '=', 'tema.id')
                ->leftJoin('status_tjsl as status', 'form.status_id', '=', 'status.id')
                ->select(
                    'form.*',
                    'proposal.no_proposal',
                    'proposal.tahun',
                    'proposal.program_kegiatan',
                    'lembaga.nama as nama',
                    'lembaga.nama_pic as nama_pic',
                    'tema.tema as tema',
                    'status.status as status'
                )
                ->where('form.id', $id)
                ->first();
             
            if (empty($details)) {
                return redirect()->route("tjsl.fsa.index");
            }

            // Jika perlu, ambil data proposal untuk dropdown (seperti di create)
            $proposals = Proposal::whereNull('deleted_at')
                ->select('id as proposal_id', 'no_proposal')
                ->get();

            return Inertia::render("TJSL/MasterData/FSA/Edit", [
                "details" => $details,
                "proposals" => $proposals,
            ]);
        }

    public function update(Request $request){
        $formData   = $request->input('form');
        $fileData   = $request->file('form.dokument');
        $proposal   = $formData['proposal_id'] ?? null;
        $status     = $request->input("status");
        $id         = $request->input("id");
        $curUser    = Auth::user();
        if (empty($id)) {
    return redirect()->route("tjsl.fsa.index")->with('error', 'ID tidak ditemukan!');
}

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
            'updated_by'            => $curUser->id,
            'updated_at'            => Carbon::now(),
            'status_id'             => $status_id,
        ];

        DB::beginTransaction();

        try {
            // update data
            $update = FSA::where('id',$id)->update($save_data);
        
            // Save Log
            $saveLog = $this->saveLog('form_survey_awal_tjsl', $id, "update record status : " . $status, $curUser->id);

            DB::commit();

            return redirect()->route("tjsl.fsa.index")->with('success', 'Data updated successfully!!');
        } catch (\Throwable $th) {
           
            DB::rollBack();

            Log::error('Error update Form Survey Awal: ' . $th->getMessage());

            return redirect()->route("tjsl.fsa.index")->with('error', 'Something went wrong!');
        }
    }

    public function detail($id)
>>>>>>> Stashed changes
    {
        if (empty($id)) {
                return redirect()->route("tjsl.fsa.index");
            }
            $details = DB::table('form_survey_awal_tjsl as form')
                ->leftJoin('proposal_tjsl as proposal', 'form.proposal_id', '=', 'proposal.id')
                ->leftJoin('lembaga_penerima_bantuan_tjsl as lembaga', 'proposal.lembaga_penerima_bantuan_id', '=', 'lembaga.id')
                ->leftJoin('tema_tjsl as tema', 'proposal.tema_id', '=', 'tema.id')
                ->leftJoin('users as pic_smi', 'proposal.users_pic_id', '=', 'pic_smi.id')
                ->leftJoin('status_tjsl as status', 'form.status_id', '=', 'status.id')
                ->select(
                    'form.*',
                    'proposal.no_proposal',
                    'proposal.tahun',
                    'proposal.program_kegiatan',
                    'lembaga.nama as nama',
                    'pic_smi.name as nama_pic',
                    'tema.tema as tema',
                    'status.status as status'
                )
                ->where('form.id', $id)
                ->first();
             
            if (empty($details)) {
                return redirect()->route("tjsl.fsa.index");
            }

            // Jika perlu, ambil data proposal untuk dropdown (seperti di create)
            $proposals = Proposal::whereNull('deleted_at')
                ->select('id as proposal_id', 'no_proposal')
                ->get();

            return Inertia::render("TJSL/MasterData/FSA/Edit", [
                "details" => $details,
                "proposals" => $proposals,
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

    if (empty($id)) {
        return redirect()->route("tjsl.fsa.index")->with('error', 'ID tidak ditemukan!');
    }

    // Ambil data lama dari database
    $oldData = FSA::find($id);
    $oldFiles = [];
    if ($oldData && $oldData->dokument) {
        $oldFiles = json_decode($oldData->dokument, true) ?? [];
    }

    $fileNames = $oldFiles; // Default: file lama tetap ada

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
        return redirect()->route("tjsl.fsa.index")->with('error', 'Status not found!');
    }
    $proposal_tjsl = DB::table('proposal_tjsl')->where('id', $proposal)->first();
    if ($proposal_tjsl) {
        $proposal_id = $proposal_tjsl->id;
        $jumlah_bantuan_diajukan = $proposal_tjsl->jumlah_bantuan;
    } else {
        return redirect()->route("tjsl.fsa.index")->with('error', 'nomor proposal not found!');
    }

    $save_data = [
        'proposal_id'            => $proposal_id,
        'tanggal_fsa'            => Carbon::parse($formData["tanggal_fsa"])->format('Y-m-d'),
        'jumlah_bantuan_diajukan' =>$jumlah_bantuan_diajukan,
        'tahapan'                => $formData['tahapan'],
        'dokument'               => json_encode($fileNames ?? []),
        'updated_by'            => $curUser->id,
        'updated_at'            => Carbon::now(),
        'status_id'             => $status_id,
    ];

    DB::beginTransaction();

    try {
        // update data
        $update = FSA::where('id', $id)->update($save_data);

        // Save Log
        $saveLog = $this->saveLog('form_survey_awal_tjsl', $id, "update record status : " . $status, $curUser->id);

        DB::commit();

        return redirect()->route("tjsl.fsa.index")->with('success', 'Data updated successfully!!');
    } catch (\Throwable $th) {
        DB::rollBack();

        Log::error('Error update Form Survey Awal: ' . $th->getMessage());

        return redirect()->route("tjsl.fsa.index")->with('error', 'Something went wrong!');
    }
}

    public function detail($id)
    {
        
        if (empty($id)) :
            return redirect()->route("tjsl.fsa.index");
        endif;
        // Get Detail FSA
        $details = FSA::with(['proposal.lembagaPenerimaBantuan','proposal.tema','proposal.users','status'])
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
    

    public function EditPic(Request $request, $id){
     try {
        $request->validate([
            'users_pic_id' => 'required|exists:users,id',
        ]);

        $user = Auth::user();

        // Ambil data FSA
        $fsa = FSA::find($id);
        if (!$fsa) {
            return response()->json(['success' => false, 'message' => 'Data not found!'], 404);
        }

        // Ambil proposal terkait
        $proposal = Proposal::find($fsa->proposal_id);
        if (!$proposal) {
            return response()->json(['success' => false, 'message' => 'Proposal not found!'], 404);
        }

        // Update users_pic_id di proposal
        $proposal->users_pic_id = $request->input('users_pic_id');
        $proposal->updated_at = Carbon::now();
        $proposal->save();

        $picUser = User::find($request->input('users_pic_id'));
        $picName = $picUser ? $picUser->name : $request->input('users_pic_id');

        // Simpan log
        $this->saveLog(
            'form_survey_awal_tjsl',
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

        public function getAllPicNames()
        {
            $users = User::select('id', 'name')->orderBy('name')->get();
            return response()->json($users);
        }

    public function refreshDetail($id)
    {
      if (empty($id)) {
        return response()->json(['success' => false, 'message' => 'ID tidak ditemukan!'], 404);
    }

    // Get Detail FSA beserta relasi
    $details = FSA::with([
        'proposal.lembagaPenerimaBantuan',
        'proposal.tema',
        'proposal.users',
        'status'
    ])->where("id", $id)->first();

    if (empty($details)) {
        return response()->json(['success' => false, 'message' => 'Data tidak ditemukan!'], 404);
    }

    // Log jika perlu
    $this->auditCustomLog(FSA::class, "Open Detail Tab", $id);

    // Kembalikan JSON, bukan Inertia
    return response()->json([
        'success' => true,
        'details' => $details
    ]);
}
    

}