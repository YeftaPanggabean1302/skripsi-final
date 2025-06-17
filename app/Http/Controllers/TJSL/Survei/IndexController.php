<?php

namespace App\Http\Controllers\TJSL\Survei;
use Inertia\Inertia;

use App\Domain\TJSL\LogHistory\Traits\LogHistoryTjslTraits;
use App\Domain\TJSL\MasterData\Models\SurveyTjsl;
use App\Http\Controllers\Controller;
use DB;
use Illuminate\Http\Request;

class IndexController extends Controller
{
    use LogHistoryTjslTraits;

    public function index(Request $request)
    {
        return Inertia::render('TJSL/Survei/Index', [
            'active' => 'survei',
        ]);
    }

    public function list(Request $request)
    {
        $query = DB::table('survey_tjsl as survei')
        ->leftJoin('form_survey_awal_tjsl as form', 'survei.fsa_id', '=', 'form.id')
        ->leftJoin('proposal_tjsl as proposal', 'form.proposal_id', '=', 'proposal.id')
        ->leftJoin('lembaga_penerima_bantuan_tjsl as lembaga', 'proposal.lembaga_penerima_bantuan_id', '=', 'lembaga.id')
        ->leftJoin('tema_tjsl as t','proposal.tema_id','=','t.id')
        ->leftJoin('status_tjsl as st', 'survei.status_id', '=', 'st.id') 
        ->leftJoin('users as pic_smi', 'proposal.users_pic_id', '=', 'pic_smi.id')
        ->select(
            'survei.id',
            'proposal.tahun',
            'proposal.no_proposal as nomor_proposal',
            'lembaga.nama as nama_lembaga_penerima_bantuan',
            'form.tanggal_fsa as tanggal_fsa',
            'survei.tanggal_survey as tanggal_survei',
            'pic_smi.name as pic_pt_smi',
            'st.status as status',
        )
        ->whereNull('form.deleted_at');
         
        if ($request->has('search') && !empty($request->input("search"))) {
        $search = $request->input('search');
        $query->where(function ($q) use ($search) {
            $q->where('proposal.tahun', 'like', '%' . $search . '%')
                ->orWhere('proposal.no_proposal', 'like', '%' . $search . '%')
                ->orWhere('lembaga.nama', 'like', '%' . $search . '%')
                ->orWhere('form.tanggal_fsa', 'like', '%' . $search . '%')
                ->orWhere('survei.tanggal_survey', 'like', '%' . $search . '%')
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
        $query->orderBy('form.updated_at', "DESC");
    }
    $data = $query->paginate($request->get('per_page', 10));
    return [
        'data' => $data
    ];
    }

    public function detail($id)
    {
        
        if (empty($id)) :
            return redirect()->route("tjsl.survei.index");
        endif;
        // Get Detail FSA
        $details = SurveyTjsl::with(['fsa.proposal', 'fsa.proposal.lembagaPenerimaBantuan','fsa.proposal.tema','fsa.proposal.users','status'])
        ->where("id", $id)->first();
    
        if (empty($details)) :
            return redirect()->route("tjsl.survei.index");
        endif;

        // Create logs
        $this->auditCustomLog(SurveyTjsl::class, "Open Detail Tab", $id);

        return Inertia::render("TJSL/Survei/Detail", [
            "details" => $details
        ]);
        
    }

}
