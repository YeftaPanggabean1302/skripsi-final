<?php

namespace App\Http\Controllers\TJSL\Assessment;

use App\Domain\Proposal\Models\Assessment;
use App\Domain\PUMK\MasterData\Models\Assessment as ModelsAssessment;
use App\Domain\TJSL\LogHistory\Traits\LogHistoryTjslTraits;
use App\Domain\TJSL\MasterData\Models\AssessmentTJSL;
use App\Domain\TJSL\MasterData\Models\Proposal;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Inertia\Inertia;

class IndexController extends Controller
{
    use LogHistoryTjslTraits;
     public function index(Request $request){
        return Inertia::render('TJSL/MasterData/Assessment/Index', [
            'active' => 'assessment',
        ]);
    }

    public function list(Request $request){
        $query = DB::table('assessment_tjsl as assessment')
        ->leftJoin('proposal_tjsl as proposal', 'assessment.proposal_id', '=', 'proposal.id')
        ->leftJoin('lembaga_penerima_bantuan_tjsl as lembaga', 'proposal.lembaga_penerima_bantuan_id', '=', 'lembaga.id')
        ->leftJoin('tema_tjsl as t','proposal.tema_id','=','t.id')
        ->leftJoin('status_tjsl as st', 'assessment.status_id', '=', 'st.id') 
        ->leftJoin('users as pic_smi', 'proposal.users_pic_id', '=', 'pic_smi.id')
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
         
        if ($request->has('search') && !empty($request->input("search"))) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('proposal.tahun', 'like', '%' . $search . '%')
                    ->orWhere('proposal.no_proposal', 'like', '%' . $search . '%')
                    ->orWhere('lembaga.nama', 'like', '%' . $search . '%')
                    ->orWhere('proposal.jumlah_bantuan','like','%' . $search . '%')
                    ->orWhere('assessment.jumlah_bantuan_disetujui','like','%' . $search . '%')
                    ->orWhere('assessment.tanggal_assessment', 'like', '%' . $search . '%')
                    ->orWhere('pic_smi.name', 'like', '%' . $search . '%');
                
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
            $query->orderBy('assessment.updated_at', "DESC");
        }
            $data = $query->paginate($request->get('per_page', 10));
                return [
                'data' => $data
        ];
    }

    public function create(){

        $curUser = Auth::user();
        $proposals = Proposal::whereNull('deleted_at')
            ->where('status_proposal_id', 5)
            ->where('users_pic_id', $curUser->id)
            ->whereNotExists(function ($query) {
                $query->select(DB::raw(1))
                    ->from('assessment_tjsl')
                    ->whereRaw('assessment_tjsl.proposal_id = proposal_tjsl.id')
                    ->whereNull('assessment_tjsl.deleted_at');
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

        $sektors = DB::table('tema_tjsl')
        ->whereNull('deleted_at')
        ->select('id', 'tema')
        ->get();

        $sdgs = DB::table('sdgs_tjsl')
        ->whereNull('deleted_at')
        ->select('id', 'nama', 'images')
        ->get()
        ->map(function($item) {
            $images = json_decode($item->images, true);
            $filename = null;
            if (is_array($images) && count($images) > 0) {
                // Jika $images[0] adalah array, ambil elemen pertamanya
                $filename = is_array($images[0]) ? ($images[0][0] ?? null) : $images[0];
            }
            if ($filename) {
                $item->image_url = url('/storage/uploads/sdgs/' . $filename);
            } else {
                $item->image_url = asset('sdgs/notfound.png');
            }
            return $item;
        });

        return Inertia::render('TJSL/MasterData/Assessment/Create', [
            "proposals" => $dataProposals,
            "sektor_tjsl" => $sektors,
            "sdgs_tjsl"=>$sdgs,
        ]);
    }

    public function store(Request $request){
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
                    $file->storeAs('tjsl/uploads/assessment', $file->getClientOriginalName(), 'public');
                }
            } else {
                // Jika single file
                $fileNames[] = $fileData->getClientOriginalName();
                $fileData->storeAs('tjsl/uploads/assessment', $fileData->getClientOriginalName(), 'public');
            }
        }
        $status_tjsl = DB::table('status_tjsl')->where('status', $status)->first();
        if ($status_tjsl) {
            $status_id = $status_tjsl->id;
        } else {
            // Handle the case where the status is not found
            return redirect()->route("tjsl.assessment.index")->with('error', 'Status not found!');
        }
        $proposal_tjsl = DB::table('proposal_tjsl')->where('id', $proposal)->first();
        if ($proposal_tjsl) {
            $proposal_id = $proposal_tjsl->id;
            $jumlah_bantuan_diajukan = $proposal_tjsl->jumlah_bantuan;
            $users_pic_id = $proposal_tjsl->users_pic_id; // Ambil dari tabel proposal_tjsl
        } else {
            // Handle the case where the status is not found
            return redirect()->route("tjsl.assessment.index")->with('error', 'nomor proposal not found!');
        }
        Log::info('Proposal jumlah_bantuan:', ['jumlah_bantuan' => $proposal_tjsl->jumlah_bantuan]);

        $save_data = [
        'proposal_id'            => $proposal_id,
        'users_pic_id'           => $users_pic_id,
        'tanggal_assessment'     => !empty($formData["tanggal_assessment"])
            ? Carbon::parse($formData["tanggal_assessment"])->format('Y-m-d')
            : null,
        'tema_id'                => is_array($formData['tema']) ? $formData['tema']['id'] : $formData['tema'],
        'termin_pencairan'       => $formData['termin_pencairan'],
        'memo_penyaluran_ke'     => $formData['memo_penyaluran_ke'],
        'jumlah_bantuan_disetujui' => is_string($formData['jumlah_bantuan_disetujui'])
            ? (float)str_replace('.', '', $formData['jumlah_bantuan_disetujui'])
            : $formData['jumlah_bantuan_disetujui'],
        'dokument'               => json_encode($fileNames ?? []),
        'created_by'             => $curUser->id,
        'updated_by'             => $curUser->id,
        'created_at'             => Carbon::now(),
        'updated_at'             => Carbon::now(),
        'status_id'              => $status_id,
        'sdgs_id'                => is_array($formData['sdgs']) ? $formData['sdgs'][0] : $formData['sdgs'],
        ];

        DB::beginTransaction();

        try {
            // Save data
            $create = AssessmentTJSL::create($save_data);
            // Save Log
            $saveLog = $this->saveLog('assessment_tjsl', $create->id, "create new record status : " . $status, $curUser->id);


            DB::commit();

            return redirect()->route("tjsl.assessment.index")->with('success', 'Data saved successfully!!');
        } catch (\Throwable $th) {
            DB::rollBack();

            Log::error('Error create Assessment: ' . $th->getMessage());

            return redirect()->route("tjsl.assessment.index")->with('error', 'Something went wrong!');
        }
    }

    public function detail($id){

        if (empty($id)) :
            return redirect()->route("tjsl.assessment.index");
        endif;
        // Get Detail FSA
        $details = AssessmentTJSL::with(['proposal.lembagaPenerimaBantuan', 'proposal.tema', 'proposal.users', 'status'])
            ->where("id", $id)->first();
        if (empty($details)) :
            return redirect()->route("tjsl.assessment.index");
        endif;
        $sdgs = DB::table('sdgs_tjsl')
            ->whereNull('deleted_at')
            ->select('id', 'nama', 'images')
            ->get()
            ->map(function($item) {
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

        // Create logs
        $this->auditCustomLog(AssessmentTJSL::class, "Open Detail Tab", $id);

        return Inertia::render("TJSL/MasterData/Assessment/Detail", [
            "details" => $details,
            "sdgs" => $sdgs
        ]);
    }
    
    public function edit($id){
    
        if (empty($id)) {
            return redirect()->route("tjsl.assessment.index");
        }
        $details = DB::table('assessment_tjsl as assessment')
        ->leftJoin('proposal_tjsl as proposal', 'assessment.proposal_id', '=', 'proposal.id')
        ->leftJoin('lembaga_penerima_bantuan_tjsl as lembaga', 'proposal.lembaga_penerima_bantuan_id', '=', 'lembaga.id')
        ->leftJoin('tema_tjsl as t','proposal.tema_id','=','t.id')
        ->leftJoin('status_tjsl as st', 'assessment.status_id', '=', 'st.id') 
        ->leftJoin('users as pic_smi', 'proposal.users_pic_id', '=', 'pic_smi.id')
        ->leftJoin('sdgs_tjsl as sdgs','assessment.sdgs_id','=','sdgs.id')
        ->select(
            'assessment.id',
            'assessment.tanggal_assessment',
            'assessment.jumlah_bantuan_disetujui',
            'assessment.termin_pencairan',
            'assessment.memo_penyaluran_ke',
            'sdgs.images',
            'proposal.tahun',
            'proposal.program_kegiatan',
            'proposal.no_proposal as no_proposal',
            'proposal.jumlah_bantuan as jumlah_bantuan_diajukan',
            'lembaga.nama as nama_lembaga',
            'lembaga.alamat',
            't.tema',
            'pic_smi.name as pic_pt_smi',
            'st.status as status',
        )
        ->where('assessment.id', $id)
        ->first();
        
        if(empty($details)){
            return redirect()->route('tjsl.assessment.index');
        }
        $proposals = Proposal::whereNull('deleted_at')
            ->select('id as proposal_id', 'no_proposal')
            ->get();
            
        $sektors = DB::table('tema_tjsl')
        ->whereNull('deleted_at')
        ->select('id', 'tema')
        ->get();

        return Inertia::render("TJSL/MasterData/Assessment/Edit", [
            "details" => $details,
            "proposals" => $proposals,
            "sektor_tjsl"=>$sektors,
        ]);
    }

    public function getDataProposal(Request $request){
        $proposal_id = $request->input("proposal_id");
        $proposal = Proposal::with(['lembagaPenerimaBantuan', 'tema', 'users'])->find($proposal_id);

        if (!$proposal) {
            return response()->json(['error' => 'Proposal not found'], 404);
        }

        return response()->json([
            "tahun" => $proposal->tahun,
            "no_proposal" => $proposal->no_proposal,
            "program_kegiatan" => $proposal->program_kegiatan,
            "nama_lembaga" => $proposal->lembagaPenerimaBantuan->nama ?? '',
            "pic_pt_smi" => $proposal->users->name ?? '',
            "tema" => $proposal->tema->tema ?? '',
            "jumlah_bantuan_diajukan" => $proposal->jumlah_bantuan,
            "alamat" =>$proposal->lembagaPenerimaBantuan->alamat ??'',
        ]);
    }

   
    public function update(Request $request) {
        $formData   = $request->input('form');
        $fileData   = $request->file('form.dokument');
        $proposal   = $formData['proposal_id'] ?? null;
        $status     = $request->input("status");
        $id         = $request->input("id");
        $curUser    = Auth::user();

        if (empty($id)) {
            return redirect()->route("tjsl.assessment.index")->with('error', 'ID tidak ditemukan!');
        }

        // Inisialisasi default fileNames
        $fileNames = [];

        // Jika ada file baru diupload, proses seperti biasa
        if (!empty($fileData)) {
            if (is_array($fileData)) {
                foreach ($fileData as $file) {
                    $fileNames[] = $file->getClientOriginalName();
                    $file->storeAs('tjsl/uploads/assessment', $file->getClientOriginalName(), 'public');
                }
            } else {
                $fileNames[] = $fileData->getClientOriginalName();
                $fileData->storeAs('tjsl/uploads/assessment', $fileData->getClientOriginalName(), 'public');
            }
        } else {
            // Tidak ada file baru → gunakan file lama dari $formData
            if (!empty($formData['dokument']) && is_array($formData['dokument'])) {
                $fileNames = $formData['dokument'];
            }
        }

        $status_tjsl = DB::table('status_tjsl')->where('status', $status)->first();
        if ($status_tjsl) {
            $status_id = $status_tjsl->id;
        } else {
            return redirect()->route("tjsl.assessment.index")->with('error', 'Status not found!');
        }

        $proposal_tjsl = DB::table('proposal_tjsl')->where('id', $proposal)->first();
        if ($proposal_tjsl) {
            $proposal_id = $proposal_tjsl->id;
            $users_pic_id = $proposal_tjsl->users_pic_id;
        } else {
            return redirect()->route("tjsl.assessment.index")->with('error', 'nomor proposal not found!');
        }

        $save_data = [
            'proposal_id'            => $proposal_id,
            'users_pic_id'           => $users_pic_id,
            'tanggal_assessment'     => !empty($formData["tanggal_assessment"])
                ? Carbon::parse($formData["tanggal_assessment"])->format('Y-m-d')
                : null,
            'tema_id'                => is_array($formData['tema']) ? $formData['tema']['id'] : $formData['tema'],
            'termin_pencairan'       => $formData['termin_pencairan'],
            'memo_penyaluran_ke'     => $formData['memo_penyaluran_ke'],
            'jumlah_bantuan_disetujui' => is_string($formData['jumlah_bantuan_disetujui'])
                ? (float)str_replace('.', '', $formData['jumlah_bantuan_disetujui'])
                : $formData['jumlah_bantuan_disetujui'],
            'dokument'               => json_encode($fileNames ?? []),
            'updated_by'             => $curUser->id,
            'updated_at'             => Carbon::now(),
            'status_id'              => $status_id,
            'sdgs_id'                => is_array($formData['sdgs']) ? $formData['sdgs'][0] : $formData['sdgs'],
        ];

        DB::beginTransaction();

        try {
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

}
