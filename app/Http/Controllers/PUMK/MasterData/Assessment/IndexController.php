<?php

namespace App\Http\Controllers\PUMK\MasterData\Assessment;

use App\Domain\PUMK\MasterData\Models\Assessment;
use App\Domain\PUMK\MasterData\Traits\LogHistoryTraits;
use App\Domain\PUMK\MasterData\Traits\NumbersFormat;
use App\Http\Controllers\Controller;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;

class IndexController extends Controller
{
    use LogHistoryTraits;
    use NumbersFormat;

    public function index()
    {
        return Inertia::render("PUMK/MasterData/Asessment/Index");
    }

    public function list(Request $request)
    {
        $query = Assessment::query();

        // Filter by search term if provided
        if ($request->has('search') || !empty($request->input("search"))) {
            $query->where('nama_file_assessment', 'like', '%' . $request->input('search') . '%')
                ->orWhere('tahun_penyaluran', 'like', '%' . $request->input('search') . '%')
                ->orWhere('nama_lembaga', 'like', '%' . $request->input('search') . '%')
                ->orWhere('alamat_lembaga', 'like', '%' . $request->input('search') . '%')
                ->orWhere("status", 'like', '%' . $request->input('search') . '%')
                ->orWhere("jumlah_anggaran", 'like', '%' . $request->input('search') . '%');
        }

        // Filter by year if provided
        if ($request->has('year') && !empty($request->input('year'))) {
            $query->where('tahun_penyaluran', $request->input('year'));
        }

        $data = $query->orderBy('id', "DESC")->paginate($request->get('per_page', 10));

        return [
            'data' => $data
        ];
    }

    public function store(Request $request)
    {
        $formData   = $request->input('form');
        $fileData   = $request->file('form');
        $status     = $request->input("status");
        $fileNames = [];

        if (empty($formData) && empty($fileData)) return;

        if (!empty($fileData)):

            foreach ($fileData["upload_file"] as $key => $value) :
                $fileNames[] = $value->getClientOriginalName();
                $path = $value->storeAs('uploads', $value->getClientOriginalName(), 'public'); // Store in the public/uploads directory
            endforeach;

        endif;

        $save_data = [
            'lembaga_penyalur_pumk_id'  => 1,
            'nama_file_assessment'       => $formData['nama_file_assessment'],
            "tanggal_assessment"        => Carbon::parse($formData['tanggal_assessment'])->format("Y-m-d"),
            "tahun_penyaluran"          => $formData["tahun_penyaluran"],
            "sektor_bantuan"            => "PUMK",
            "jumlah_anggaran"           => $this->parseToDecimal($formData["jumlah_anggaran_pumk"]),
            "jumlah_mitra_binaan"       => $formData["jumlah_mitra_binaan"],
            "upload_file"               => json_encode($fileNames),
            "created_by"                => 1,
            "updated_by"                => 1,
            "created_at"                => date("Y-m-d H:i:s"),
            "status"                    => $status,
            "nama_lembaga"              => $formData["nama_lembaga"],
            "alamat_lembaga"            => $formData["alamat_lembaga_penyalur"]
        ];

        DB::beginTransaction();

        try {
            // Save data
            $create = Assessment::create($save_data);

            // Save Log
            $saveLog = $this->saveLog('assessment_pumk', $create->id, "create new record", 1);

            DB::commit();

            return redirect()->route("pumk.assessment.index")->with('success', 'Data saved successfully!!');
        } catch (\Throwable $th) {
            DB::rollBack();

            Log::error('Error create Assessment: ' . $th->getMessage());

            return redirect()->route("pumk.assessment.index")->with('error', 'Something went wrong!');
        }
    }

    public function detail($id)
    {
        if (empty($id)) :
            return redirect()->route("pumk.assessment.index");
        endif;

        // Get Detail PUMK
        $details = Assessment::where("id", $id)->first();

        if (empty($details)) :
            return redirect()->route("pumk.assessment.index");
        endif;

        $details->tanggal_assessment    = Carbon::parse($details->tanggal_assessment)->format("d-m-Y");
        $details->jumlah_anggaran       = $this->formatRupiah($details->jumlah_anggaran);
        $details->upload_file           = implode(",", json_decode($details->upload_file));

        return Inertia::render("PUMK/MasterData/Asessment/Detail", [
            "details" => $details
        ]);
    }

    public function create()
    {
        return Inertia::render("PUMK/MasterData/Asessment/Create");
    }

    public function edit($id)
    {
        if (empty($id)) return;

        // Get Detail PUMK
        $details = Assessment::where("id", $id)->first();

        if (empty($details)) return;

        return Inertia::render("PUMK/MasterData/Asessment/Edit", [
            "details" => $details
        ]);
    }

    public function update(Request $request)
    {
        $formData   = $request->input('form');
        $fileData   = $request->file('form');
        $status     = $request->input("status");
        $id         = $request->input("id");
        $fileNames = [];

        if (empty($formData) && empty($fileData)) return;

        if (!empty($fileData)):

            foreach ($fileData["upload_file"] as $key => $value) :
                $fileNames[] = $value->getClientOriginalName();
                $path = $value->storeAs('uploads', $value->getClientOriginalName(), 'public'); // Store in the public/uploads directory
            endforeach;

        endif;

        $save_data = [
            'lembaga_penyalur_pumk_id'  => 1,
            'nama_file_assessment'       => $formData['nama_file_assessment'],
            "tanggal_assessment"        => Carbon::parse($formData['tanggal_assessment'])->format("Y-m-d"),
            "tahun_penyaluran"          => $formData["tahun_penyaluran"],
            "sektor_bantuan"            => "PUMK",
            "jumlah_anggaran"           => $this->parseToDecimal($formData["jumlah_anggaran_pumk"]),
            "jumlah_mitra_binaan"       => $formData["jumlah_mitra_binaan"],
            "upload_file"               => json_encode($fileNames),
            "updated_by"                => 1,
            "updated_at"                => date("Y-m-d H:i:s"),
            "status"                    => $status,
            "nama_lembaga"              => $formData["nama_lembaga"],
            "alamat_lembaga"            => $formData["alamat_lembaga_penyalur"]
        ];

        DB::beginTransaction();

        try {
            // update data
            $update = Assessment::where('id', $id)->update($save_data);

            $saveLog = $this->saveLog('assessment_pumk', $id, "update record", 1);

            DB::commit();

            return redirect()->route("pumk.assessment.index")->with('success', 'Data updated successfully!!');
        } catch (\Throwable $th) {

            DB::rollBack();

            Log::error('Error update Assessment: ' . $th->getMessage());

            return redirect()->route("pumk.assessment.index")->with('error', 'Something went wrong!');
        }
    }

    public function delete($id)
    {
        $checkExist = Assessment::where("id", $id)->first();

        if (empty($checkExist)) return;

        DB::beginTransaction();

        try {
            Assessment::where("id", $id)->delete();
            DB::commit();

            return true;
        } catch (\Throwable $th) {
            DB::rollBack();

            Log::error('Error update Assessment: ' . $th->getMessage());
            return false;
        }
    }

    public function detailAssessment(Request $request)
    {

        $idAssessment = $request->input("id_assessment");

        // Get Details
        $details = Assessment::where("id", $idAssessment)->first();

        if (empty($details)) return [];

        return $details;
    }
}
