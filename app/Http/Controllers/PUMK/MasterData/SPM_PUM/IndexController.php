<?php

namespace App\Http\Controllers\PUMK\MasterData\SPM_PUM;
use App\Domain\PUMK\MasterData\Models\SpmPumModels;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;

class IndexController extends Controller
{
    public function list(Request $request)
    {
        // $query = SpmPumModels::query();
        $query = SpmPumModels::query()
        ->select('spm_pum_pumk.*', 'assessment_pumk.tahun_penyaluran', 'assessment_pumk.nama_lembaga')
        ->join('assessment_pumk', 'assessment_pumk.id', '=', 'spm_pum_pumk.assessment_pumk_id');

        
        // Filter by search term if provided
        // if ($request->has('search')) {
        //     $query->where('nama_file_assessment', 'like', '%' . $request->input('search') . '%');
        // }

        // // Filter by year if provided
        // if ($request->has('year') && $request->input('year') !== 'All') {
        //     $query->whereYear('date', $request->input('year'));
        // }

        $data = $query->paginate($request->get('per_page', 10));

        return [
            'data' => $data
        ];
    }

    public function store(Request $request) {

        dd($request->input('form'), $request->file('form'));

    }

    public function index() {
        return Inertia::render('PUMK/MasterData/SPM_PUM/Index');
    }

    public function create()
    {
        return Inertia::render("PUMK/MasterData/SPM_PUM/Create");
    }
}
