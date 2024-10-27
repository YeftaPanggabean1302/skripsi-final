<?php

namespace App\Http\Controllers\PUMK\MasterData\MemoPenyaluran;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;

class IndexController extends Controller
{

    public function Index() {

        return Inertia::render('PUMK/MasterData/MemoProposal/Index');

    }

    public function create() {

        return Inertia::render('PUMK/MasterData/MemoProposal/Create');

    }

    public function detail() {

        return Inertia::render('PUMK/MasterData/MemoProposal/Detail');

    }

}
