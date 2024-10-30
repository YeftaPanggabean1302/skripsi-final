<?php

namespace App\Http\Controllers\PUMK\MasterData\Assessment;

use App\Domain\PUMK\MasterData\Models\Assessment;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;

class IndexController extends Controller
{
    public function index()
    {
        return Inertia::render("PUMK/MasterData/Asessment/Index");
    }

    public function list(Request $request)
    {
        $query = Assessment::query();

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

    public function create()
    {
        return Inertia::render("PUMK/MasterData/Asessment/Create");
    }
}
