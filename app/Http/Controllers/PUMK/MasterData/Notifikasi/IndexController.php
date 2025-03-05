<?php

namespace App\Http\Controllers\PUMK\MasterData\Notifikasi;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;

class IndexController extends Controller
{

    public function index() {
        return Inertia::render('PUMK/MasterData/Notifikasi/Index');
    }

    public function list() {
    }

    public function create() {
        return Inertia::render('PUMK/MasterData/Notifikasi/Create');
    }

}
