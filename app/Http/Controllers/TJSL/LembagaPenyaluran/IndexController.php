<?php

namespace App\Http\Controllers\TJSL\LembagaPenyaluran;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB; // Gunakan DB facade
use Inertia\Inertia;

class IndexController extends Controller
{
    public function index()
    {
        \Log::info('Index method called');
        return Inertia::render('TJSL/LembagaPenyaluran/Index');
    }
}