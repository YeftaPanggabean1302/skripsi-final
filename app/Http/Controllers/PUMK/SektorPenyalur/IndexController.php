<?php

namespace App\Http\Controllers\PUMK\SektorPenyalur;

use App\Domain\PUMK\LembagaPenyalur\Models\LembagaPenyalurModels;
use App\Domain\PUMK\MasterData\Models\MitraBinaanDetailModels;
use App\Domain\PUMK\MasterData\Models\SektorPenyalurModels;
use App\Http\Controllers\Controller;
use App\MitraBinaanPumk;
use Illuminate\Support\Facades\DB;
use Illuminate\Http\Request;
use Inertia\Inertia;

class IndexController extends Controller
{
    public function index() {
        return Inertia::render('PUMK/SektorPenyaluran/Index');
    }

    public function getMitraData(Request $request)
    {
        // Query data from `mitra_binaan_details_pumk` and join with `sektor_penyaluran_pumk`
        // $query = DB::table('mitra_binaan_details_pumk as mitra')
        //     ->join('sektor_penyaluran_pumk as sektor', 'mitra.id_sektor_penyaluran', '=', 'sektor.id')
        //     ->select(
        //         'sektor.nama_sektor_penyaluran as label',
        //         DB::raw('ISNULL(CAST(COUNT(mitra.id_mitra_binaan_details) AS INT), 0) as value'),
        //         DB::raw('CASE
        //                     WHEN sektor.nama_sektor_penyaluran = \'Perdagangan\' THEN \'#4caf50\'
        //                     WHEN sektor.nama_sektor_penyaluran = \'Jasa\' THEN \'#2196f3\'
        //                     WHEN sektor.nama_sektor_penyaluran = \'Pertanian\' THEN \'#ffeb3b\'
        //                     WHEN sektor.nama_sektor_penyaluran = \'Kerajinan/Kriya\' THEN \'#ff5722\'
        //                     WHEN sektor.nama_sektor_penyaluran = \'Perkebunan\' THEN \'#9c27b0\'
        //                     WHEN sektor.nama_sektor_penyaluran = \'Peternakan\' THEN \'#00bcd4\'
        //                     ELSE \'#cccccc\'
        //                  END as color')
        //     )
        //     ->leftJoin('mitra_binaan_pumk', 'mitra_binaan_pumk.id_mitra_binaan_details', '=', 'mitra.id_mitra_binaan_details')
        //     ->leftJoin('lembaga_penyaluran_details_pumk', 'mitra_binaan_pumk.id_lembaga_penyalur_details', '=', 'lembaga_penyaluran_details_pumk.id')
        //     ->where('mitra_binaan_pumk.status', 'selesai') // where mitra status selesai
        //     ->whereNull('mitra.deleted_at') // Exclude deleted records
        //     ->whereNull('sektor.deleted_at') // Exclude deleted records
        //     ->whereNull('mitra_binaan_pumk.deleted_at') // Exclude deleted records
        //     ->whereNull('lembaga_penyaluran_details_pumk.deleted_at') // Exclude deleted records
        //     ->groupBy('sektor.nama_sektor_penyaluran');

        $query = MitraBinaanDetailModels::join('sektor_penyaluran_pumk as sektor', 'mitra_binaan_details_pumk.id_sektor_penyaluran', '=', 'sektor.id')
            ->leftJoin('mitra_binaan_pumk', 'mitra_binaan_pumk.id', '=', 'mitra_binaan_details_pumk.id_mitra_binaan')
            ->leftJoin('lembaga_penyaluran_details_pumk', 'mitra_binaan_pumk.id_lembaga_penyalur_details', '=', 'lembaga_penyaluran_details_pumk.id')
            ->select(
                'sektor.nama_sektor_penyaluran as label',
                DB::raw('ISNULL(CAST(COUNT(mitra_binaan_details_pumk.id) AS INT), 0) as value'),
                DB::raw('CASE
                            WHEN sektor.nama_sektor_penyaluran = \'Perdagangan\' THEN \'#4caf50\'
                            WHEN sektor.nama_sektor_penyaluran = \'Jasa\' THEN \'#2196f3\'
                            WHEN sektor.nama_sektor_penyaluran = \'Pertanian\' THEN \'#ffeb3b\'
                            WHEN sektor.nama_sektor_penyaluran = \'Kerajinan/Kriya\' THEN \'#ff5722\'
                            WHEN sektor.nama_sektor_penyaluran = \'Perkebunan\' THEN \'#9c27b0\'
                            WHEN sektor.nama_sektor_penyaluran = \'Peternakan\' THEN \'#00bcd4\'
                            ELSE \'#cccccc\'
                         END as color')
            )->where('mitra_binaan_pumk.status', 'selesai') // where mitra status selesai
            ->whereNull('mitra_binaan_details_pumk.deleted_at') // Exclude deleted records
            ->whereNull('sektor.deleted_at') // Exclude deleted records
            ->whereNull('mitra_binaan_pumk.deleted_at') // Exclude deleted records
            ->whereNull('lembaga_penyaluran_details_pumk.deleted_at') // Exclude deleted records
            ->groupBy('sektor.nama_sektor_penyaluran');

        // if ($request->has('search')) {
        //     $search = $request->input('search');
        //     $query->where(function ($q) use ($search) {
        //         $q->where('nama_file_bast', 'like', '%' . $search . '%')
        //             ->orWhere('tahun_penyaluran', 'like', '%' . $search . '%')
        //             ->orWhere('tanggal_bast', 'like', '%' . $search . '%')
        //             ->orWhere('bast_pumk.status', 'like', '%' . $search . '%');
        //     });
        // }

         // Filter by start and end year if provided
        if ($request->has('end_year') && $request->has('start_year') && !empty($request->input('start_year')) && !empty($request->input('end_year'))) {
            // $query->whereBetween('lembaga_penyaluran_details_pumk.tahun_penyaluran', $request->input('end_year'));
            $query->whereRaw('CAST([tahun_penyaluran] AS INT) BETWEEN ? AND ?', [$request->input('start_year'), $request->input('end_year')]);
        }
        // Filter by start year if provided
        elseif ($request->has('start_year') && !empty($request->input('start_year'))) {
            $query->where('lembaga_penyaluran_details_pumk.tahun_penyaluran', $request->input('start_year'));
        }
        // Filter by end year if provided
        elseif ($request->has('end_year') && !empty($request->input('end_year'))) {
            $query->where('lembaga_penyaluran_details_pumk.tahun_penyaluran', $request->input('end_year'));
        }

        if ($request->has('institution') && !empty($request->input('institution'))) {
            $query->where('lembaga_penyaluran_details_pumk.lembaga_penyaluran_pumk_id', $request->input('institution'));
        }

        // $data = $query->orderBy('id', "DESC")->paginate($request->get('per_page', 10));
        $query = $query->get();
        return response()->json($query);
    }

    public function getPembiayaanData(Request $request)
    {
        // dd($request->input('year'));
        // $query = DB::table('mitra_binaan_details_pumk as mitra')
        //     ->selectRaw('
        //         sektor.nama_sektor_penyaluran as label,
        //         SUM(mitra.jumlah_pembiayaan) as value,
        //         CASE
        //             WHEN sektor.nama_sektor_penyaluran = \'Perdagangan\' THEN \'#4caf50\'
        //             WHEN sektor.nama_sektor_penyaluran = \'Jasa\' THEN \'#2196f3\'
        //             WHEN sektor.nama_sektor_penyaluran = \'Pertanian\' THEN \'#ffeb3b\'
        //             WHEN sektor.nama_sektor_penyaluran = \'Kerajinan/Kriya\' THEN \'#ff5722\'
        //             WHEN sektor.nama_sektor_penyaluran = \'Perkebunan\' THEN \'#9c27b0\'
        //             WHEN sektor.nama_sektor_penyaluran = \'Peternakan\' THEN \'#00bcd4\'
        //             ELSE \'#cccccc\'
        //         END as color
        //     ')
        //     ->join('sektor_penyaluran_pumk as sektor', 'mitra.id_sektor_penyaluran', '=', 'sektor.id')
        //     ->leftJoin('mitra_binaan_pumk', 'mitra_binaan_pumk.id_mitra_binaan_details', '=', 'mitra.id_mitra_binaan_details')
        //     ->leftJoin('lembaga_penyaluran_details_pumk', 'mitra_binaan_pumk.id_lembaga_penyalur_details', '=', 'lembaga_penyaluran_details_pumk.id')
        //     ->where('mitra_binaan_pumk.status', 'selesai') // where mitra status selesai
        //     ->whereNull('mitra.deleted_at')
        //     ->whereNull('sektor.deleted_at')
        //     ->whereNull('mitra_binaan_pumk.deleted_at')
        //     ->whereNull('lembaga_penyaluran_details_pumk.deleted_at')
        //     ->groupBy('sektor.nama_sektor_penyaluran');
            // ->get();
            $query = MitraBinaanDetailModels::join('sektor_penyaluran_pumk as sektor', 'mitra_binaan_details_pumk.id_sektor_penyaluran', '=', 'sektor.id')
            ->leftJoin('mitra_binaan_pumk', 'mitra_binaan_pumk.id', '=', 'mitra_binaan_details_pumk.id_mitra_binaan')
            ->leftJoin('lembaga_penyaluran_details_pumk', 'mitra_binaan_pumk.id_lembaga_penyalur_details', '=', 'lembaga_penyaluran_details_pumk.id')
            ->selectRaw('
                sektor.nama_sektor_penyaluran as label,
                SUM(mitra_binaan_details_pumk.jumlah_pembiayaan) as value,
                CASE
                    WHEN sektor.nama_sektor_penyaluran = \'Perdagangan\' THEN \'#4caf50\'
                    WHEN sektor.nama_sektor_penyaluran = \'Jasa\' THEN \'#2196f3\'
                    WHEN sektor.nama_sektor_penyaluran = \'Pertanian\' THEN \'#ffeb3b\'
                    WHEN sektor.nama_sektor_penyaluran = \'Kerajinan/Kriya\' THEN \'#ff5722\'
                    WHEN sektor.nama_sektor_penyaluran = \'Perkebunan\' THEN \'#9c27b0\'
                    WHEN sektor.nama_sektor_penyaluran = \'Peternakan\' THEN \'#00bcd4\'
                    ELSE \'#cccccc\'
                END as color
            ')->where('mitra_binaan_pumk.status', 'selesai') // where mitra status selesai
            ->whereNull('mitra_binaan_details_pumk.deleted_at') // Exclude deleted records
            ->whereNull('sektor.deleted_at') // Exclude deleted records
            ->whereNull('mitra_binaan_pumk.deleted_at') // Exclude deleted records
            ->whereNull('lembaga_penyaluran_details_pumk.deleted_at') // Exclude deleted records
            ->groupBy('sektor.nama_sektor_penyaluran');

        // if ($request->has('search')) {
        //     $search = $request->input('search');
        //     $query->where(function ($q) use ($search) {
        //         $q->where('nama_file_bast', 'like', '%' . $search . '%')
        //             ->orWhere('tahun_penyaluran', 'like', '%' . $search . '%')
        //             ->orWhere('tanggal_bast', 'like', '%' . $search . '%')
        //             ->orWhere('bast_pumk.status', 'like', '%' . $search . '%');
        //     });
        // }

        // Filter by start and end year if provided
        if ($request->has('end_year') && $request->has('start_year') && !empty($request->input('start_year')) && !empty($request->input('end_year'))) {
            // $query->whereBetween('lembaga_penyaluran_details_pumk.tahun_penyaluran', $request->input('end_year'));
            $query->whereRaw('CAST([tahun_penyaluran] AS INT) BETWEEN ? AND ?', [$request->input('start_year'), $request->input('end_year')]);
        }
        // Filter by start year if provided
        elseif ($request->has('start_year') && !empty($request->input('start_year'))) {
            $query->where('lembaga_penyaluran_details_pumk.tahun_penyaluran', $request->input('start_year'));
        }

        // Filter by end year if provided
        elseif ($request->has('end_year') && !empty($request->input('end_year'))) {
            $query->where('lembaga_penyaluran_details_pumk.tahun_penyaluran', $request->input('end_year'));
        }

        if ($request->has('institution') && !empty($request->input('institution'))) {
            $query->where('lembaga_penyaluran_details_pumk.lembaga_penyaluran_pumk_id', $request->input('institution'));
        }
        $query = $query->get();
        // $data = $query->orderBy('id', "DESC")->paginate($request->get('per_page', 10));
        // dd($query);
        return response()->json($query);
    }

    public function getLembagaPenyalurList()
    {
        $query = LembagaPenyalurModels::all();
        return response()->json($query);
    }
}
