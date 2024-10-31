<?php

namespace App\Http\Controllers\PUMK\MasterData\BAST;
use App\Domain\PUMK\MasterData\Models\BastModels;
use App\Http\Controllers\Controller;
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
        return Inertia::render('PUMK/MasterData/BAST/Index');
    }

    public function create()
    {
        return Inertia::render("PUMK/MasterData/BAST/Create");
    }
}
