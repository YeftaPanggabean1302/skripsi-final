<?php

namespace App\Http\Controllers\PUMK\MasterData\SPM_PUM;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;

class IndexController extends Controller
{
    public function index() {
        return Inertia::render('PUMK/MasterData/SPM_PUM/Index');
    }
}
