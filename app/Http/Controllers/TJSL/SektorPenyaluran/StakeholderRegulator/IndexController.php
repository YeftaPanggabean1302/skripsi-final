<?php

namespace App\Http\Controllers\TJSL\SektorPenyaluran\StakeholderRegulator;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;

class IndexController extends Controller
{
    public function index()
    {
        $currentYear = date('Y');

        return Inertia::render('TJSL/SektorPenyaluran/StakeholderRegulator/Index', [
            'year' => $currentYear
        ]);
    }
}
