<?php

namespace App\Http\Controllers\PUMK\MasterData\SektorPenyalur;

use App\Domain\PUMK\MasterData\Models\SektorPenyalurModels;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;

class IndexController extends Controller
{
    // public function index() {
    //     return Inertia::render('PUMK/SektorPenyaluran/Index');
    // }
    public function list(Request $request)
    {
        $query = SektorPenyalurModels::query();

        // Filter by search term if provided
        // if ($request->has('search')) {
        //     $search = $request->input('search');
        //     $query->where(function ($q) use ($search) {
        //         $q->where('nama_file_verifikasi', 'like', '%' . $search . '%')
        //           ->orWhere('tahun_penyaluran', 'like', '%' . $search . '%')
        //           ->orWhere('nama_lembaga', 'like', '%' . $search . '%')
        //           ->orWhere('verifikasi_pumk.nomor_perjanjian', 'like', '%' . $search . '%')
        //           ->orWhere('verifikasi_pumk.tanggal_verifikasi', 'like', '%' . $search . '%')
        //           ->orWhere('verifikasi_pumk.status', 'like', '%' . $search . '%');
        //     });
        // }

        // // Filter by year if provided
        // if ($request->has('year') && !empty($request->input('year'))) {
        //     $query->where('tahun_penyaluran', $request->input('year'));
        // }

        $data = $query->orderBy('id', "DESC")->paginate($request->get('per_page', 10));

        // dd($data);
        return [
            'data' => $data
        ];
    }
}
