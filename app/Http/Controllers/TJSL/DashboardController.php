<?php

namespace App\Http\Controllers\TJSL;

use App\Domain\TJSL\Traits\LdapTraits;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{

    public function index() {
        return Inertia::render('TJSL/Dashboard/Index', [
            'active' => 'dashboard',
        ]);
    }
}
