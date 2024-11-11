<?php

namespace App\Http\Controllers\PUMK\MasterData\PKS;

use App\Domain\PUMK\MasterData\Models\Assessment;
use App\Domain\PUMK\MasterData\Models\PKSModels;
use App\Domain\PUMK\MasterData\Traits\LogHistoryTraits;
use App\Http\Controllers\Controller;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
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

        $availAssesment = Assessment::whereNotIn("id", $listSelectedAssessmentId)->get(['id', 'nama_file_assessment']);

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

        if (!empty($fileData["upload_file_legal_review"])):

            foreach ($fileData["upload_file_legal_review"] as $key => $value) :
                $fileNames_legal_review[] = $value->getClientOriginalName();
                $path = $value->storeAs('uploads', $value->getClientOriginalName(), 'public'); // Store in the public/uploads directory
            endforeach;

        endif;

        if (!empty($fileData["upload_file_pks"])):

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

            return redirect()->route("pumk.pks.index")->with('success', 'Data saved successfully!!');
        } catch (\Throwable $th) {
            DB::rollBack();

            Log::error('Error create PUMK: ' . $th->getMessage());

            return redirect()->route("pumk.pks.index")->with('error', 'Something went wrong!');
        }
    }

    public function list(Request $request)
    {
        $query = PKSModels::query()
            ->join('assessment_pumk', 'assessment_pumk.id', '=', 'perjanjian_kerjasama_pumk.assessment_pumk_id')
            ->select('perjanjian_kerjasama_pumk.*', 'assessment_pumk.tahun_penyaluran as tahun_penyaluran'); // Replace 'some_column' with actual columns you need

        // Filter by search term if provided
        if ($request->has('search') && !empty($request->input("search"))) {
            $query->where('nama_file_pks', 'like', '%' . $request->input('search') . '%')
                ->orWhere('tahun_penyaluran', 'like', '%' . $request->input('search') . '%')
                ->orWhere('nomor_pks', 'like', '%' . $request->input('search') . '%')
                ->orWhere('tanggal_pks', 'like', '%' . $request->input('search') . '%')
                ->orWhere('perjanjian_kerjasama_pumk.status', 'like', '%' . $request->input('search') . '%');
        }

        // Filter by year if provided
        if ($request->has('year') && !empty($request->input('year'))) {
            $query->where('tahun_penyaluran', $request->input('year'));
        }

        $data = $query->orderBy('perjanjian_kerjasama_pumk.id', "DESC")->paginate($request->get('per_page', 10));

        return [
            'data' => $data
        ];
    }

    public function detail($id)
    {

        // Get Details
        $details = PKSModels::find($id);

        $details->upload_file_pks           = implode(", ", json_decode($details->upload_file_pks));
        $details->upload_file_legal_review  = implode(", ", json_decode($details->upload_file_legal_review));
        $details->tanggal_pks               = Carbon::parse($details->tanggal_pks)->format("d-m-Y");

        return Inertia::render('PUMK/MasterData/PKS/Detail', [
            'details'       => $details,
            'assessment'    => $details->assessment
        ]);
    }

    public function delete($id)
    {
        $checkExist = PKSModels::find($id);

        if (empty($checkExist)) return;

        DB::beginTransaction();

        try {
            $checkExist->delete();
            DB::commit();

            return true;
        } catch (\Throwable $th) {
            DB::rollBack();
            Log::error('Error delete Memo Penyaluran: ' . $th->getMessage());
            return false;
            //throw $th;
        }
    }

    public function edit($id)
    {
        // Details Memo Penyaluran
        $details = PKSModels::where("perjanjian_kerjasama_pumk.id", $id)
            ->select(['perjanjian_kerjasama_pumk.*', 'assessment_pumk.id as assessment_id', 'assessment_pumk.nama_file_assessment', 'assessment_pumk.tahun_penyaluran'])
            ->join("assessment_pumk", "assessment_pumk.id", "=", "perjanjian_kerjasama_pumk.assessment_pumk_id")
            ->first();

        // List Avail Assessment
        $listSelectedAssessmentId = PKSModels::pluck('assessment_pumk_id')->toArray();
        $availAssesment = Assessment::whereNotIn("id", $listSelectedAssessmentId)->get(['id', 'nama_file_assessment']);

        // Push selected details
        $availAssesment = $availAssesment->push(["id" => $details->assessment_id, "nama_file_assessment" => $details->nama_file_assessment]);

        return Inertia::render('PUMK/MasterData/PKS/Edit', [
            "details"            => $details,
            "detailAsessment"    => $availAssesment
        ]);
    }

    public function update(Request $request)
    {
        $formData               = $request->input('form');
        $fileData               = $request->file('form');
        $id                     = $request->input("id");
        $status                 = $request->input("status");
        $curUser                = Auth::user();
        $fileNames_legal_review = [];
        $fileNames_file_pks     = [];

        if (empty($formData) && empty($fileData)) return;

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
        ];

        if (!empty($fileData["upload_file_legal_review"])):

            foreach ($fileData["upload_file_legal_review"] as $key => $value) :
                $fileNames_legal_review[] = $value->getClientOriginalName();
                $path = $value->storeAs('uploads', $value->getClientOriginalName(), 'public'); // Store in the public/uploads directory
            endforeach;

            $save_data["upload_file_legal_review"] = json_encode($fileNames_legal_review);

        endif;

        if (!empty($fileData["upload_file_pks"])):

            foreach ($fileData["upload_file_pks"] as $key => $value) :
                $fileNames_file_pks[] = $value->getClientOriginalName();
                $path = $value->storeAs('uploads', $value->getClientOriginalName(), 'public'); // Store in the public/uploads directory
            endforeach;

            $save_data["upload_file_pks"] = json_encode($fileNames_file_pks);

        endif;

        DB::beginTransaction();

        try {
            // Save data
            $create = PKSModels::where("id", $id)->update($save_data);

            // Save Log
            $saveLog = $this->saveLog('perjanjian_kerjasama_pumk', $id, "update record", $curUser->id);

            DB::commit();

            return redirect()->route("pumk.pks.index")->with('success', 'Data updated successfully!!');
        } catch (\Throwable $th) {
            DB::rollBack();

            Log::error('Error update PUMK: ' . $th->getMessage());

            return redirect()->route("pumk.pks.index")->with('error', 'Something went wrong!');
        }
    }
}
