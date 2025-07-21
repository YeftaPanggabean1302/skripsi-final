<?php

namespace App\Http\Controllers\TJSL\SPM_PUM;

use App\Http\Controllers\Controller;
use Inertia\Inertia;
use Illuminate\Http\Request;

class IndexController extends Controller
{
    public function index()
    {
        return Inertia::render('TJSL/MasterData/SPM_PUM/Index');
    }
    public function create()
    {
        
        return Inertia::render('TJSL/MasterData/SPM_PUM/Create');
    }
}
