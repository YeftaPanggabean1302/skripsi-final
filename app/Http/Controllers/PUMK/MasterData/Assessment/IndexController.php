<?php

namespace App\Http\Controllers\PUMK\MasterData\Assessment;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;

class IndexController extends Controller
{
    public function index() {

        return Inertia::render("PUMK/MasterData/Asessment/Index");

    }

    public function create() {
        return Inertia::render("PUMK/MasterData/Asessment/Create");
    }
}
