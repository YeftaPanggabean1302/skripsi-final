<?php

namespace App\Http\Controllers\TJSL\SPM_PUM;

use App\Domain\TJSL\MasterData\Models\Spm_Pum;
use App\Http\Controllers\Controller;
use Inertia\Inertia;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class IndexController extends Controller
{
    public function index()
    {
        return Inertia::render('TJSL/MasterData/SPM_PUM/Index');
    }

    public function list(Request $request){
      
        $query = Spm_Pum::query()
            ->leftJoin('proposal_tjsl as proposal', 'spm_pum_tjsl.proposal_id', '=', 'proposal.id')
            ->leftJoin('lembaga_penerima_bantuan_tjsl as lembaga', 'proposal.lembaga_penerima_bantuan_id', '=', 'lembaga.id')
            ->leftJoin('assessment_tjsl as assessment', 'proposal.id', '=', 'assessment.proposal_id')
            ->leftJoin('status_tjsl as st', 'spm_pum_tjsl.status_id', '=', 'st.id')
            ->leftJoin('users as pic_smi', 'spm_pum_tjsl.users_pic_id', '=', 'pic_smi.id')
            ->leftJoin('tema_tjsl as sektor', 'proposal.tema_id', '=', 'sektor.id')
            ->select(
                'spm_pum_tjsl.id', 
                'proposal.tahun',
                'proposal.no_proposal as nomor_proposal',
                'lembaga.nama as nama_lembaga_penerima_bantuan',
                'sektor.tema as sektor_tjsl',
                'assessment.jumlah_bantuan_disetujui as nilai_pencairan',
                'assessment.termin_pencairan as termin',
                'st.status as status',
                'pic_smi.name as pic_pt_smi',
            );
            
            if ($request->has('pic') && !empty($request->input('pic'))) {
            $query->where('spm_pum_tjsl.users_pic_id', $request->input('pic'));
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
                $query->orderBy('spm_pum_tjsl.updated_at', "DESC");
        }

            $data = $query->paginate($request->get('per_page', 10));
                return [
                'data' => $data
            ];
    }

    public function create()
    {
        
        return Inertia::render('TJSL/MasterData/SPM_PUM/Create');
    }
}
