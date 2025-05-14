<?php
namespace App\Http\Controllers\TJSL\LembagaPenyalurBantuan;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;

class IndexController extends Controller
{
    public function index()
    {
        return Inertia::render('TJSL/MasterData/LembagaPenyalurBantuan/Index');
    }
    public function create()
    {
        return Inertia::render('TJSL/MasterData/LembagaPenyalurBantuan/Create');
    }

}
