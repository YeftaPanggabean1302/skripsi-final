<?php

namespace App\Http\Controllers\TJSL\Proposal;

use App\Domain\TJSL\MasterData\Models\Tema;
use App\Domain\TJSL\MasterData\Models\Wilayah;
use App\Domain\TJSL\Traits\Proposal;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;

class IndexController extends Controller
{
    use Proposal;

    public function index()  {

        return Inertia::render('TJSL/Proposal/Index', [
            'active' => 'proposal',
        ]);

    }

    public function detail($id) {
        return Inertia::render('TJSL/Proposal/Detail', [
            'active' => 'proposal',
        ]);

    }

    public function Edit($id) {
        return Inertia::render('TJSL/Proposal/Edit', [
            'active' => 'proposal',
        ]);
    }

    public function create() {
        // Get Wilayah List
        $wilayah = Wilayah::get(['id as value', 'nama as label'])->toArray();

        // Get Tema List
        $tema = Tema::get(['id as value', 'tema as label'])->toArray();

        $uniqueCode = $this->generateProposalCode();

        return Inertia::render('TJSL/Proposal/Create', [
            'active' => 'proposal',
            'wilayah' => $wilayah,
            'tema' => $tema,
            'curentYear' => date('Y'),
            'uniqueCode' => $uniqueCode,
        ]);
    }

    public function store(Request $request) {

        dd($request->input());

    }

    public function getStakeHolderActive() {

    }
}
