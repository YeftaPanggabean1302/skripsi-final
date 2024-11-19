<?php

namespace App\Http\Controllers\PUMK\Kalkulator;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;

class IndexController extends Controller
{
    public function Index()
    {
        return Inertia::render('PUMK/Kalkulator/Index');
    }

    public function create() {
        return Inertia::render("PUMK/Kalkulator/Create");
    }
}
