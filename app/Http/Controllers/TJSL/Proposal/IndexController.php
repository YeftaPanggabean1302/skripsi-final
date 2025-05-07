<?php

namespace App\Http\Controllers\TJSL\Proposal;

use App\Domain\TJSL\Traits\Ldap;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;

class IndexController extends Controller
{

    use Ldap;

    public function index()  {

        return Inertia::render('TJSL/Proposal/Index', [
            'active' => 'proposal',
        ]);

    }

    public function detail($id) {
        return Inertia::render('TJSL/Proposal/Detail', [
            'active' => 'proposal',
        ]);

    }

    public function Edit($id) {
        return Inertia::render('TJSL/Proposal/Edit', [
            'active' => 'proposal',
        ]);
    }

    public function create() {
        return Inertia::render('TJSL/Proposal/Create', [
            'active' => 'proposal',
        ]);
    }
}
