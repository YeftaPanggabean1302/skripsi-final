<?php

namespace App\Http\Controllers\TJSL\MemoPenyaluran;

use App\Domain\TJSL\LogHistory\Traits\LogHistoryTjslTraits;
use App\Domain\TJSL\LogHistory\Models\LogHistoryTjsl;
use App\Domain\TJSL\MasterData\Models\MemoPayung;
use App\Domain\TJSL\MasterData\Models\MemoPenyaluran;
use App\Domain\TJSL\MasterData\Models\AssessmentTJSL;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;
use Carbon\Carbon;

class IndexController extends Controller
{
    use LogHistoryTjslTraits;
    public function index()
    {
        return Inertia::render('TJSL/MasterData/MemoPenyaluran/Index');
    }

    public function list(Request $request)
    {
         $query = MemoPenyaluran::query()
            ->select([
                    'memo_penyaluran_tjsl.id',
                    'memo_penyaluran_tjsl.penyaluran_ke',
                    'memo_penyaluran_tjsl.nomor_penyaluran',
                    'memo_penyaluran_tjsl.tanggal',
                    'memo_payung_tjsl.tahun',
                    'memo_payung_tjsl.nomor_memo',
                    'memo_payung_tjsl.anggaran_program_tjsl',
                    'status_tjsl.status',
            ])
            ->leftJoin('memo_payung_tjsl', 'memo_penyaluran_tjsl.memo_payung_id', '=', 'memo_payung_tjsl.id')
            ->leftJoin('status_tjsl', 'memo_penyaluran_tjsl.status_id', '=', 'status_tjsl.id');

            if ($request->has('search') && !empty($request->input("search"))) {
                $search = $request->input('search');
                $query->where(function ($q) use ($search) {
                    $q->where('memo_payung_tjsl.tahun', 'like', '%' . $search . '%')
                        ->orWhere('memo_payung_tjsl.nomor_memo', 'like', '%' . $search . '%')
                        ->orWhere('memo_payung_tjsl.anggaran_program_tjsl', 'like', '%' . $search . '%')
                        ->orWhere('memo_penyaluran_tjsl.penyaluran_ke', 'like', '%' . $search . '%')
                        ->orWhere('memo_penyaluran_tjsl.nomor_penyaluran', 'like', '%' . $search . '%');
                });
            }
            // Filter by year if provided
            if ($request->has('year') && !empty($request->input('year'))) {
                $query->where('memo_payung_tjsl.tahun', $request->input('year'));
            }
            if ($request->has('status') && !empty($request->input('status'))) {
                $query->where('status_tjsl.status', $request->input('status'));
            }

            // Sort by request if exist
            if ($request->has('sortColumn') && !empty($request->input('sortColumn'))) {
                $query->orderBy($request->input('sortColumn'), $request->input("sortOrder"));
            } else {
                $query->orderBy('memo_penyaluran_tjsl.updated_at', "DESC");
            }

        $data = $query->paginate($request->get('per_page', 10));
        return [
            'data' => $data
        ];
    }
   public function sektorList(Request $request)
    {
        $query = AssessmentTJSL::query()
            ->select([
                'proposal_tjsl.no_proposal as no_proposal',
                'lembaga_penerima_bantuan_tjsl.nama as nama_lembaga_penerima_bantuan',
                'tema_tjsl.tema as tema',
                'assessment_tjsl.jumlah_bantuan_disetujui as anggaran_yang_disetujui',
            ])
            ->join('proposal_tjsl', 'assessment_tjsl.proposal_id', '=', 'proposal_tjsl.id')
            ->leftJoin('lembaga_penerima_bantuan_tjsl', 'proposal_tjsl.lembaga_penerima_bantuan_id', '=', 'lembaga_penerima_bantuan_tjsl.id')
            ->leftJoin('tema_tjsl', 'assessment_tjsl.tema_id', '=', 'tema_tjsl.id');

        if ($request->has('penyaluran_ke') && !empty($request->input('penyaluran_ke'))) {
            $query->where('assessment_tjsl.memo_penyaluran_ke', $request->input('penyaluran_ke'));
        }
        // Filter by sektor if provided
        if ($request->has('sektor') && !empty($request->input('sektor'))) {
            $query->where('tema_tjsl.tema', $request->input('sektor'));
        }
        $data = $query->paginate($request->get('per_page', 10));
        return [
            'data' => $data
        ];
    }

    public function create()
    {
        $memoPayung = MemoPayung::whereNull('deleted_at')
            ->where('status_id', 4)
            ->select('id', 'tahun', 'nomor_memo')
            ->get();

        $dataMemoPayung = [];
        foreach ($memoPayung as $value) {
            $dataMemoPayung[] = [
                "id" => $value->id,
                "tahun" => $value->tahun,
                "nomor_memo" => $value->nomor_memo, 
            ];
        }
        $assessmentPenyaluranKe = AssessmentTJSL::query()
                ->whereNotNull('memo_penyaluran_ke')
                ->distinct()
                ->orderBy('memo_penyaluran_ke')
                ->pluck('memo_penyaluran_ke')
                ->toArray();

        // Ambil total jumlah_bantuan_disetujui per penyaluran_ke
        $jumlahAnggaranPerTermin = AssessmentTJSL::query()
            ->whereNotNull('memo_penyaluran_ke')
            ->select('memo_penyaluran_ke as penyaluran_ke', DB::raw('SUM(jumlah_bantuan_disetujui) as jumlah_anggaran_total'))
            ->groupBy('memo_penyaluran_ke')
            ->orderBy('memo_penyaluran_ke')
            ->get();
        return Inertia::render('TJSL/MasterData/MemoPenyaluran/Create', [
            "memoPayungs" => $dataMemoPayung,
            "assessmentPenyaluranKe" => $assessmentPenyaluranKe,
            "jumlahAnggaranPerTermin" => $jumlahAnggaranPerTermin,
        ]);
    }

    

    


     public function detail($id)
    {

        if (empty($id)) :
            return redirect()->route("tjsl.memo-penyaluran.index");
        endif;
        // Get Detail Memo Penyaluran
         $details = MemoPenyaluran::query()
            ->select(
                'memo_penyaluran_tjsl.id',
                'memo_penyaluran_tjsl.penyaluran_ke',
                'memo_penyaluran_tjsl.nomor_penyaluran',
                'memo_penyaluran_tjsl.perihal',
                'memo_penyaluran_tjsl.tanggal',
                'memo_penyaluran_tjsl.dokument',
                'memo_payung_tjsl.tahun',
                'status_tjsl.status',
                'memo_payung_tjsl.nomor_memo',
                'memo_payung_tjsl.anggaran_program_tjsl',
                
            )
            ->leftJoin('memo_payung_tjsl', 'memo_penyaluran_tjsl.memo_payung_id', '=', 'memo_payung_tjsl.id')
            ->leftJoin('status_tjsl','memo_penyaluran_tjsl.status_id','=','status_tjsl.id')
            ->where("memo_penyaluran_tjsl.id", $id)
            ->first();
        if (empty($details)) :
            return redirect()->route("tjsl.memo-penyaluran.index");
        endif;
        // Create logs
        $this->auditCustomLog(MemoPenyaluran::class, "Open Detail Tab", $id);
        return Inertia::render("TJSL/MasterData/MemoPenyaluran/Detail", [
            "details" => $details
        ]);
    }


    public function edit($id)
    {
        if (empty($id)) {
            return redirect()->route("tjsl.fsa.index");
        }
        $details = MemoPenyaluran::query()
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
            ->first()

            ->leftJoin('proposal_tjsl as proposal', 'form.proposal_id', '=', 'proposal.id')
            ->leftJoin('lembaga_penerima_bantuan_tjsl as lembaga', 'proposal.lembaga_penerima_bantuan_id', '=', 'lembaga.id')
            ->leftJoin('tema_tjsl as tema', 'proposal.tema_id', '=', 'tema.id')
            ->leftJoin('status_tjsl as status', 'form.status_id', '=', 'status.id')
            ->leftJoin('users as pic_smi', 'form.users_pic_id', '=', 'pic_smi.id');
           
        if (empty($details)) {
            return redirect()->route("tjsl.fsa.index");
        }

        // Jika perlu, ambil data proposal untuk dropdown (seperti di create)
        $proposals = MemoPayung::whereNull('deleted_at')
            ->select('id as proposal_id', 'no_proposal')
            ->get();

        return Inertia::render("TJSL/MasterData/FSA/Edit", [
            "details" => $details,
            "proposals" => $proposals,
        ]);
    }

    public function refreshDetail($id)
    {
        if (empty($id)) {
            return response()->json(['error' => 'ID not provided'], 400);
        }
        
        // Get Detail Memo Penyaluran
        $details = MemoPenyaluran::with(['memoPayung','users', 'status'])
            ->where("id", $id)->first();
            
        if (empty($details)) {
            return response()->json(['error' => 'Record not found'], 404);
        }

        return response()->json([
            "details" => $details
        ]);
    }

    public function store(Request $request){
        $formData   = $request->input('form');
        $fileData   = $request->file('form.file_assessment');
        $memoPayung   = $formData['memo_payung_id'] ?? null;
        $status     = $request->input("status");
        $curUser    = Auth::user();

        if (!empty($fileData)) {
            $fileNames = [];
            if (is_array($fileData)) {
                foreach ($fileData as $file) {
                    $fileNames[] = $file->getClientOriginalName();
                    $file->storeAs('tjsl/uploads/memo_penyaluran', $file->getClientOriginalName(), 'public');
                }
            } else {
                $fileNames[] = $fileData->getClientOriginalName();
                $fileData->storeAs('tjsl/uploads/memo_penyaluran', $fileData->getClientOriginalName(), 'public');
            }
        }
        $status_tjsl = DB::table('status_tjsl')->where('status', $status)->first();
        if ($status_tjsl) {
            $status_id = $status_tjsl->id;
        } else {
            return redirect()->route("tjsl.memo-penyaluran.index")->with('error', 'Status not found!');
        }
        $memoPayung_tjsl = DB::table('memo_payung_tjsl')->where('id', $memoPayung)->first();
        if ($memoPayung_tjsl) {
            $memo_payung_id = $memoPayung_tjsl->id;
        } else {
            return redirect()->route("tjsl.memo-penyaluran.index")->with('error', 'nomor memo not found!');
        }
          $save_data = [
                'memo_payung_id' => $memo_payung_id,
                'nomor_penyaluran' => $formData['nomor_memo_penyaluran'],
                'penyaluran_ke' => $formData['penyaluran_ke'],
                'perihal' => $formData['perihal_memo_penyaluran'],
                'tanggal' => !empty($formData['tanggal_memo_penyaluran'])
                    ? Carbon::parse($formData['tanggal_memo_penyaluran'])->format('Y-m-d')
                    : null,
                'dokument'=> json_encode($fileNames ?? []),
                'status_id' => $status_tjsl->id,
                'created_by' => $curUser->id,
                'updated_by' => $curUser->id,
                'created_at' => Carbon::now(),
                'updated_at' => Carbon::now(),
            ];

        DB::beginTransaction();

        try {
            $create = MemoPenyaluran::create($save_data);

            $this->saveLog('memo_penyaluran_tjsl', $create->id, "create new record status : " . $status, $curUser->id);

            DB::commit();
            return redirect()->route("tjsl.memo-penyaluran.index")->with('success', 'Data saved successfully!!');
        } catch (\Throwable $th) {
            DB::rollBack();

            Log::error('Error create Assessment: ' . $th->getMessage());

            return redirect()->route("tjsl.memo-penyaluran.index")->with('error', 'Something went wrong!');
        }
    }

     public function getDataMemoPayung(Request $request)
    {
        $memo_payung_id = $request->input("memo_payung_id");
        $memoPayung = MemoPayung::find($memo_payung_id);
        return response()->json([       
            'memoPayungs'=>$memoPayung,
         ]);
         
    }
    public function getSektor()
  {
    $sektors = DB::table('assessment_tjsl')
        ->join('tema_tjsl', 'assessment_tjsl.tema_id', '=', 'tema_tjsl.id')
        ->select('tema_tjsl.id', 'tema_tjsl.tema')
        ->distinct()
        ->orderBy('tema_tjsl.tema')
        ->get();
       return response()->json($sektors);
    }
    public function getHistoryLogs($id)
    {
        $query = LogHistoryTjsl::where('ids_primary_module', $id)->where("modules", "memo_penyaluran_tjsl")->orderBy("created_at", "DESC")->get();

        return [
            'data' => $query
        ];
    }
}
