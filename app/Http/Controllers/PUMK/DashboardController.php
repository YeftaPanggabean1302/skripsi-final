<?php

namespace App\Http\Controllers\PUMK;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index() {

        return Inertia::render('PUMK/Dashboard/Index', []);

    }
}
