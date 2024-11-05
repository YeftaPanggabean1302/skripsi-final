<?php

namespace App\Http\Controllers\PUMK\LembagaPenyalur;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;

class IndexController extends Controller
{

    public function Index()
    {
        return Inertia::render('PUMK/LembagaPenyalur/Index');
    }

    public function create()
    {
        return Inertia::render('PUMK/LembagaPenyalur/Create');
    }

    public function store(Request $request) {

        dd($request->input());

    }
}
