<?php

namespace App\Http\Controllers\PUMK\MasterData\MemoPenyaluran;

use App\Domain\PUMK\MasterData\Models\Assessment;
use App\Domain\PUMK\MasterData\Models\MemoProposal;
use App\Domain\PUMK\MasterData\Traits\LogHistoryTraits;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class IndexController extends Controller
{
    use LogHistoryTraits;

    public function Index()
    {

        return Inertia::render('PUMK/MasterData/MemoProposal/Index');
    }

    public function create()
    {
        $availAssesment = [];

        $listSelectedAssessmentId = MemoProposal::pluck('assessment_pumk_id')->toArray();

        $availAssesment = Assessment::whereNotIn("assessment_pumk_id", $listSelectedAssessmentId)->get(['id', 'nama_file_assessment']);

        return Inertia::render('PUMK/MasterData/MemoProposal/Create', [
            "detailAsessment" => $availAssesment
        ]);
    }

    public function detail()
    {

        return Inertia::render('PUMK/MasterData/MemoProposal/Detail');
    }

    public function list(Request $request)
    {
        $query = MemoProposal::query()
            ->join('assessment_pumk', 'assessment_pumk.id', '=', 'memo_penyaluran_pumk.assessment_pumk_id')
            ->select('memo_penyaluran_pumk.*', 'assessment_pumk.tahun_penyaluran as tahun_penyaluran'); // Replace 'some_column' with actual columns you need

        // Filter by search term if provided
        if ($request->has('search')) {
            $query->where('nama_file_memo', 'like', '%' . $request->input('search') . '%');
        }

        // Filter by year if provided
        if ($request->has('year') && !empty($request->input('year'))) {
            $query->where('tahun_penyaluran', $request->input('year'));
        }

        $data = $query->paginate($request->get('per_page', 10));

        return [
            'data' => $data
        ];
    }

    public function store(Request $request)
    {

        $formData   = $request->input('form');
        $fileData   = $request->file('form');
        $status     = $request->input("status");
        $curUser    = Auth::user();
        $fileNames = [];

        if (empty($formData) && empty($fileData)) return;

        if (!empty($fileData)):

            foreach ($fileData["upload_file"] as $key => $value) :
                $fileNames[] = $value->getClientOriginalName();
                $path = $value->storeAs('uploads', $value->getClientOriginalName(), 'public'); // Store in the public/uploads directory
            endforeach;

        endif;

        $save_data = [
            "assessment_pumk_id"    => $formData["nama_file_assessment"],
            "nama_file_memo"        => $formData["nama_file_memo"],
            "nomor_memo"            => $formData["nomor_memo"],
            "perihal"               => $formData["perihal"],
            "tanggal_memo"          => $formData["tanggal_memo"],
            "upload_file"           => json_encode($fileNames),
            "status"                => $status,
            "created_by"            => $curUser->id,
            "created_at"            => date("Y-m-d H:i:s"),
            "updated_by"            => $curUser->id,
        ];

        DB::beginTransaction();

        try {
            // Save data
            $create = MemoProposal::create($save_data);

            // Save Log
            $saveLog = $this->saveLog('memo_penyaluran_pumk', $create->id, "create new record", $curUser->id);

            DB::commit();
        } catch (\Throwable $th) {
            DB::rollBack();

            dd($th);
            // throw $th;
        }

        return redirect()->route("pumk.memo-penyalur.index");
    }
}
