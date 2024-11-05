<?php

namespace App\Http\Controllers\PUMK\MasterData\PKS;

use App\Domain\PUMK\MasterData\Models\Assessment;
use App\Domain\PUMK\MasterData\Models\PKSModels;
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
        return Inertia::render('PUMK/MasterData/PKS/Index');
    }

    public function create()
    {
        $availAssesment = [];

        $listSelectedAssessmentId = PKSModels::pluck('assessment_pumk_id')->toArray();

        $availAssesment = Assessment::whereNotIn("assessment_pumk_id", $listSelectedAssessmentId)->get(['id', 'nama_file_assessment']);

        return Inertia::render('PUMK/MasterData/PKS/Create', [
            "detailAsessment" => $availAssesment
        ]);
    }

    public function store(Request $request)
    {

        $formData               = $request->input('form');
        $fileData               = $request->file('form');
        $status                 = $request->input("status");
        $curUser                = Auth::user();
        $fileNames_legal_review = [];
        $fileNames_file_pks     = [];

        if (empty($formData) && empty($fileData)) return;

        if (!empty($fileNames_legal_review)):

            foreach ($fileData["upload_file_legal_review"] as $key => $value) :
                $fileNames_legal_review[] = $value->getClientOriginalName();
                $path = $value->storeAs('uploads', $value->getClientOriginalName(), 'public'); // Store in the public/uploads directory
            endforeach;

        endif;

        if (!empty($fileNames_file_pks)):

            foreach ($fileData["upload_file_pks"] as $key => $value) :
                $fileNames_file_pks[] = $value->getClientOriginalName();
                $path = $value->storeAs('uploads', $value->getClientOriginalName(), 'public'); // Store in the public/uploads directory
            endforeach;

        endif;

        $save_data = [
            "assessment_pumk_id"            => $formData["nama_file_assessment"],
            "nama_file_pks"                 => $formData["nama_file_pks"],
            "nomor_pks"                     => $formData["nomor_pks"],
            "nama_pks"                      => $formData["nama_pks"],
            "tanggal_pks"                   => $formData["tanggal_pks"],
            "nama_pihak_kedua"              => $formData["nama_pihak_kedua"],
            "status"                        => $status,
            "created_by"                    => $curUser->id,
            "created_at"                    => date("Y-m-d H:i:s"),
            "updated_by"                    => $curUser->id,
            "upload_file_legal_review"      => json_encode($fileNames_legal_review),
            "upload_file_pks"               => json_encode($fileNames_file_pks)
        ];

        DB::beginTransaction();

        try {
            // Save data
            $create = PKSModels::create($save_data);

            // Save Log
            $saveLog = $this->saveLog('perjanjian_kerjasama_pumk', $create->id, "create new record", $curUser->id);

            DB::commit();
        } catch (\Throwable $th) {
            DB::rollBack();

            dd($th);
            // throw $th;
        }

        return redirect()->route("pumk.pks.index");
    }

    public function list(Request $request)
    {
        $query = PKSModels::query()
            ->join('assessment_pumk', 'assessment_pumk.id', '=', 'perjanjian_kerjasama_pumk.assessment_pumk_id')
            ->select('perjanjian_kerjasama_pumk.*', 'assessment_pumk.tahun_penyaluran as tahun_penyaluran'); // Replace 'some_column' with actual columns you need

        // Filter by search term if provided
        if ($request->has('search')) {
            $query->where('nama_file_pks', 'like', '%' . $request->input('search') . '%');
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
}
