<?php

namespace App\Http\Controllers\TJSL\SPM_PUM;

use App\Domain\TJSL\MasterData\Models\Spm_Pum;
use App\Domain\TJSL\MasterData\Models\Proposal;
use App\Domain\TJSL\MasterData\Models\FPKK;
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
        // Get Proposal that has assessment (status_id = 4), and has not been used by other FPKK
        // Use chunking and select only necessary fields to optimize performance for large datasets

        $fpkk = FPKK::with([
            'proposal.lembagaPenerimaBantuan',
            'proposal.assessment.users',
            'status',
            'usersPic',
            'termins', // <-- add this to eager load termin details
        ])->first();

        $proposalOptions = [];

        Proposal::with([
            'lembagaPenerimaBantuan',
            'assessment',
            'suratPernyataan',
            'fpkk',
            'tema',
            'users'

        ])
            ->whereHas('assessment', function ($query) {
                $query->where('status_id', 4);
            })
            // ->whereHas('suratPernyataan', function ($query) {
            //     $curUser = Auth::user();

            //     $query->where('users_pic_id', $curUser->id)
            //         ->where('status_id', 4)
            //         ->where(function ($q) {
            //             // If PKS exists, its status_id must be 4
            //             $q->whereDoesntHave('perjanjianKerjaSama')
            //                 ->orWhereHas('perjanjianKerjaSama', function ($pks) {
            //                     $pks->where('status_id', 4);
            //                 });
            //         });
            // })
            ->whereHas('fpkk', function ($query) {
                $query->where('status_id', 4);
            })
            ->select('id', 'no_proposal', 'lembaga_penerima_bantuan_id', 'tahun','program_kegiatan','tema_id','users_pic_id')
            ->chunk(1000, function ($proposals) use (&$proposalOptions) {
                foreach ($proposals as $proposal) {
                    $data_termin_detail = [];
                            if ($proposal->fpkk && $proposal->fpkk->termins && $proposal->fpkk->termins->count() > 0) {
                                $data_termin_detail = $proposal->fpkk->termins->map(function ($item, $idx) {
                                    return [
                                        'id' => $idx + 1,
                                        'tanggal_termin' => $item->tanggal,
                                        'nominal' => $item->nominal,
                                    ];
                                })->toArray();
                            }
                    
                    $namaLembaga = $proposal->lembagaPenerimaBantuan ? $proposal->lembagaPenerimaBantuan->nama : '';

                    $namaPIC = $proposal->users_pic->name ?? $proposal->users->name ?? '-';
                    $picId = $proposal->suratPernyataan->perjanjianKerjaSama->users_pic_id ?? $proposal->suratPernyataan->users_pic_id ?? '-';

                    $proposalOptions[] = [
                        'label' => $proposal->no_proposal . ' | ' . $namaLembaga,   
                        'value' => $proposal->id,
                        'data_tahun' => $proposal->tahun ?? null,
                        'data_nama_assessment' => $proposal->assessment->nama_file ?? '-',
                        'data_nama_lembaga' => $namaLembaga,
                        'data_program_kegiatan' => $proposal->program_kegiatan ?? '-', 
                        'data_nilai_pencairan' => $proposal->assessment ? $proposal->assessment->jumlah_bantuan_disetujui : null,
                        'data_termin' => $proposal->assessment ? $proposal->assessment->termin_pencairan : null,
                        'data_sektor_tjsl' => $proposal->tema ? $proposal->tema->tema : '-',
                        'data_pic_name' => $namaPIC,
                        'data_pic_id' => $picId,
                        'data_termin_detail' => $data_termin_detail, 

                    ];
                }
            });
               
           return Inertia::render('TJSL/MasterData/SPM_PUM/Create', [
            'active' => 'fpkk',
            'proposals' => $proposalOptions,
        ]);
    }

    
}
