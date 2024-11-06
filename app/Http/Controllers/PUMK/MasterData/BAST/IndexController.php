<?php

namespace App\Http\Controllers\PUMK\MasterData\BAST;
use App\Domain\PUMK\MasterData\Models\BastModels;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Inertia\Inertia;

class IndexController extends Controller
{
    public function list(Request $request)
    {
        // $query = BastModels::query();
        $query = BastModels::query()
        ->select('bast_pumk.*', 'assessment_pumk.tahun_penyaluran', 'assessment_pumk.status')
        ->join('assessment_pumk', 'assessment_pumk.id', '=', 'bast_pumk.assessment_pumk_id');

        // Filter by search term if provided
        if ($request->has('search')) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('nama_file_bast', 'like', '%' . $search . '%')
                  ->orWhere('tahun_penyaluran', 'like', '%' . $search . '%')
                //   ->orWhere('tanggal_bast', 'like', '%' . $search . '%');
                  ->orWhere('status', 'like', '%' . $search . '%');
            });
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

    public function store(Request $request) {

        // dd($request->input('form'), $request->file('form'));
        $formData   = $request->input('form');
        $fileData   = $request->file('form');
        // $status     = $request->input("status");
        $fileNames = [];

        if (empty($formData) && empty($fileData)) return;

        if (!empty($fileData)):

            foreach ($fileData["upload_file"] as $key => $value) :
                $fileNames[] = $value->getClientOriginalName();
                $path = $value->storeAs('uploads', $value->getClientOriginalName(), 'public'); // Store in the public/uploads directory
            endforeach;

        endif;

        $save_data = [
            'assessment_pumk_id'        => $formData['file_assessment'],
            'nama_file_bast'            => $formData['nama_file'],
            'pihak_pertama'             => $formData['pihak_pertama'],
            'pihak_kedua'               => $formData['pihak_kedua'],
            "jumlah_anggaran_pumk"      => (int)$formData["jumlah_anggaran_pumk"],
            "upload_file"               => json_encode($fileNames),
            // "status"                    => $status,
            "created_by"                => 1,
            "updated_by"                => 1,
            "created_at"                => date("Y-m-d H:i:s"),
            // "updated_at"                => date("Y-m-d H:i:s")
        ];

        // DB::beginTransaction();

        try {
            // Save data
            $create = BastModels::create($save_data);

            // Save Log
            // $saveLog = $this->saveLog('fpkk_pumk', $create->id, "create new record", 1);

            DB::commit();
        } catch (\Throwable $th) {
            DB::rollBack();

            dd($th);
            // throw $th;
        }

        return redirect()->route("pumk.fpkk.index");

    }

    public function index() {
        return Inertia::render('PUMK/MasterData/BAST/Index');
    }

    public function create()
    {
        return Inertia::render("PUMK/MasterData/BAST/Create");
    }

    public function getAssessment() {
        return DB::table('assessment_pumk')
        ->select('assessment_pumk.id', 'assessment_pumk.nama_file_assessment')
        ->whereNotIn('assessment_pumk.id', function($query) {
            $query->select('assessment_pumk_id')
                  ->from('bast_pumk');
        })
        ->get();    
    }

    public function detail($id)
    {
        if (empty($id)) :
            return redirect()->route("pumk.bast.index");
        endif;

        // Get Detail PUMK
        // $details = BastModels::where("id", $id)->first();
        $details = BastModels::query()
        ->select('bast_pumk.*', 'assessment_pumk.tahun_penyaluran', 'assessment_pumk.jumlah_anggaran')
        ->join('assessment_pumk', 'assessment_pumk.id', '=', 'bast_pumk.assessment_pumk_id')
        ->where('bast_pumk.id', $id)
        ->first();

        if (empty($details)) :
            return redirect()->route("pumk.bast.index");
        endif;

        return Inertia::render("PUMK/MasterData/BAST/Detail", [
            "details" => $details
        ]);
    }
}
