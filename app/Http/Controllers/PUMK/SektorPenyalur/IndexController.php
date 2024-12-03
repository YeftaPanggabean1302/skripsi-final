<?php

namespace App\Http\Controllers\PUMK\SektorPenyalur;

use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\DB;
use Illuminate\Http\Request;
use Inertia\Inertia;

class IndexController extends Controller
{
    public function index() {
        return Inertia::render('PUMK/SektorPenyaluran/Index');
    }

    public function getMitraData()
    {
        // Query data from `mitra_binaan_details_pumk` and join with `sektor_penyaluran_pumk`
        $data = DB::table('mitra_binaan_details_pumk as mitra')
            ->join('sektor_penyaluran_pumk as sektor', 'mitra.id_sektor_penyaluran', '=', 'sektor.id')
            ->select(
                'sektor.nama_sektor_penyaluran as label',
                DB::raw('CAST(COUNT(mitra.id_mitra_binaan_details) AS INT) as value'),
                DB::raw('CASE 
                            WHEN sektor.nama_sektor_penyaluran = \'Perdagangan\' THEN \'#4caf50\'
                            WHEN sektor.nama_sektor_penyaluran = \'Jasa\' THEN \'#2196f3\'
                            WHEN sektor.nama_sektor_penyaluran = \'Pertanian\' THEN \'#ffeb3b\'
                            WHEN sektor.nama_sektor_penyaluran = \'Kerajinan/Kriya\' THEN \'#ff5722\'
                            WHEN sektor.nama_sektor_penyaluran = \'Perkebunan\' THEN \'#9c27b0\'
                            WHEN sektor.nama_sektor_penyaluran = \'Peternakan\' THEN \'#00bcd4\'
                            ELSE \'#cccccc\'
                         END as color')
            )
            ->whereNull('mitra.deleted_at') // Exclude deleted records
            ->groupBy('sektor.nama_sektor_penyaluran')
            ->get();
    
        return response()->json($data);
    }
    
    public function getPembiayaanData()
    {
        $data = DB::table('mitra_binaan_details_pumk as mitra')
            ->selectRaw('
                sektor.nama_sektor_penyaluran as label,
                SUM(mitra.jumlah_pembiayaan) as value,
                CASE 
                    WHEN sektor.nama_sektor_penyaluran = \'Perdagangan\' THEN \'#4caf50\'
                    WHEN sektor.nama_sektor_penyaluran = \'Jasa\' THEN \'#2196f3\'
                    WHEN sektor.nama_sektor_penyaluran = \'Pertanian\' THEN \'#ffeb3b\'
                    WHEN sektor.nama_sektor_penyaluran = \'Kerajinan/Kriya\' THEN \'#ff5722\'
                    WHEN sektor.nama_sektor_penyaluran = \'Perkebunan\' THEN \'#9c27b0\'
                    WHEN sektor.nama_sektor_penyaluran = \'Peternakan\' THEN \'#00bcd4\'
                    ELSE \'#cccccc\'
                END as color
            ')
            ->join('sektor_penyaluran_pumk as sektor', 'mitra.id_sektor_penyaluran', '=', 'sektor.id')
            ->whereNull('mitra.deleted_at')
            ->groupBy('sektor.nama_sektor_penyaluran')
            ->get();
    
        return response()->json($data);
    }
    
}
