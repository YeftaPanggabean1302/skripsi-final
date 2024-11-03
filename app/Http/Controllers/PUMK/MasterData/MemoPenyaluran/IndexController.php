<?php

namespace App\Http\Controllers\PUMK\MasterData\MemoPenyaluran;

use App\Domain\PUMK\MasterData\Models\MemoProposal;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;

class IndexController extends Controller
{

    public function Index()
    {

        return Inertia::render('PUMK/MasterData/MemoProposal/Index');
    }

    public function create()
    {

        return Inertia::render('PUMK/MasterData/MemoProposal/Create');
    }

    public function detail()
    {

        return Inertia::render('PUMK/MasterData/MemoProposal/Detail');
    }

    public function list(Request $request)
    {
        $query = MemoProposal::query();

        // Filter by search term if provided
        if ($request->has('search')) {
            $query->where('nama_file_memo', 'like', '%' . $request->input('search') . '%');
        }

        // Filter by year if provided
        // if ($request->has('year') && !empty($request->input('year'))) {
        //     $query->where('tahun_penyaluran', $request->input('year'));
        // }

        $data = $query->paginate($request->get('per_page', 10));

        return [
            'data' => $data
        ];
    }
}
