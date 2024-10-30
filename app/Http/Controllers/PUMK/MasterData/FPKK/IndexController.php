<?php

namespace App\Http\Controllers\PUMK\MasterData\FPKK;
use App\Domain\PUMK\MasterData\Models\FpkkModels;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;

class IndexController extends Controller
{
    public function list(Request $request)
    {
        $query = FpkkModels::query();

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
        
        return Inertia::render('PUMK/MasterData/FPKK/Index');        
    }
}
