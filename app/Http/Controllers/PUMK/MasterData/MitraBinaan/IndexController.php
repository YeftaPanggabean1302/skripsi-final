<?php

namespace App\Http\Controllers\PUMK\MasterData\MitraBinaan;
use App\Domain\PUMK\MasterData\Models\MitraBinaanModels;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;

class IndexController extends Controller
{
    public function index()
    {
        return Inertia::render('PUMK/MasterData/MitraBinaan/Index');
    }

    public function list(Request $request)
    {
        $query = MitraBinaanModels::query()
            ->leftJoin('lembaga_penyaluran_details_pumk', function ($join) {
                $join->on('lembaga_penyaluran_pumk.id', '=', 'lembaga_penyaluran_details_pumk.lembaga_penyaluran_pumk_id')
                    ->whereNull('lembaga_penyaluran_details_pumk.deleted_at'); // Ensure soft-deleted rows in details are excluded
            })
            ->whereNull('lembaga_penyaluran_pumk.deleted_at') // Ensure soft-deleted rows in lembaga_penyaluran_pumk are excluded
            ->select(
                'lembaga_penyaluran_pumk.id',
                'lembaga_penyaluran_pumk.nama_lembaga_penyalur',
                'lembaga_penyaluran_pumk.nama_pic',
                'lembaga_penyaluran_pumk.alamat_lembaga_penyalur',
                DB::raw('SUM(lembaga_penyaluran_details_pumk.jumlah_anggaran_pumk) as jumlah_penyaluran_pumk')
            )
            ->groupBy(
                'lembaga_penyaluran_pumk.id',
                'lembaga_penyaluran_pumk.nama_lembaga_penyalur',
                'lembaga_penyaluran_pumk.nama_pic',
                'lembaga_penyaluran_pumk.alamat_lembaga_penyalur'
            );

        // Filter by search term if provided
        if ($request->has('search')) {
            $searchTerm = $request->input('search');

            // Filter by text fields directly
            $query->where(function ($q) use ($searchTerm) {
                $q->where('nama_lembaga_penyalur', 'like', '%' . $searchTerm . '%')
                    ->orWhere('nama_pic', 'like', '%' . $searchTerm . '%')
                    ->orWhere('alamat_lembaga_penyalur', 'like', '%' . $searchTerm . '%')
                    ->orHavingRaw('SUM(lembaga_penyaluran_details_pumk.jumlah_anggaran_pumk) >= ?', [$searchTerm]);
            });
        }

        $data = $query->orderBy("lembaga_penyaluran_pumk.id", "DESC")->paginate($request->get('per_page', 10));

        return [
            'data' => $data
        ];
    }
    
    public function create()
    {
        // $availAssesment = [];

        // Get Assessment base on memo penyalur that has been done / status ( Selesai )
        // $alreadyUsed = MitraBinaanModels::pluck("assessment_pumk_id")->toArray();
        // $validAssessmentId = VerifikasiModels::where("status", "!=", "draft")->pluck("assessment_pumk_id")->toArray();

        // Merge
        // $canUsedId = array_diff($validAssessmentId, $alreadyUsed);
        // $canUsedId = array_values(array_unique(array_merge($alreadyUsed, $validAssessmentId)));

        // $availAssesment = Assessment::whereIn("id", $canUsedId)->get(['id', 'nama_file_assessment']);

        return Inertia::render("PUMK/MasterData/MitraBinaan/Create");
    }

}
