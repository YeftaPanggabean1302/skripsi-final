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

    public function getSektorPenyaluran()
    {
        $query = SektorPenyalurModels::selectRaw('
                sektor_penyaluran_pumk.nama_sektor_penyaluran as label,
                CASE
                     WHEN sektor_penyaluran_pumk.nama_sektor_penyaluran = \'Perdagangan\' THEN \'#D6292F\'
                     WHEN sektor_penyaluran_pumk.nama_sektor_penyaluran = \'Jasa\' THEN \'#6771DC\'
                     WHEN sektor_penyaluran_pumk.nama_sektor_penyaluran = \'Pertanian\' THEN \'#FF9900\'
                     WHEN sektor_penyaluran_pumk.nama_sektor_penyaluran = \'Kerajinan/Kriya\' THEN \'#265672\'
                     WHEN sektor_penyaluran_pumk.nama_sektor_penyaluran = \'Perkebunan\' THEN \'#0EA317\'
                     WHEN sektor_penyaluran_pumk.nama_sektor_penyaluran = \'Peternakan\' THEN \'#E722E7\'
                    ELSE \'#cccccc\'
                END as color
        ')->whereNull('deleted_at')->get();
        return response()->json($query);
    }

    public function getMitraData(Request $request)
    {
        $query = MitraBinaanDetailModels::join('sektor_penyaluran_pumk as sektor', 'mitra_binaan_details_pumk.id_sektor_penyaluran', '=', 'sektor.id')
            ->leftJoin('mitra_binaan_pumk', 'mitra_binaan_pumk.id', '=', 'mitra_binaan_details_pumk.id_mitra_binaan')
            ->leftJoin('lembaga_penyaluran_details_pumk', 'mitra_binaan_pumk.id_lembaga_penyalur_details', '=', 'lembaga_penyaluran_details_pumk.id')
            ->select(
                'sektor.nama_sektor_penyaluran as label',
                DB::raw('ISNULL(CAST(COUNT(mitra_binaan_details_pumk.id) AS INT), 0) as value'),
                DB::raw('CASE
                            WHEN sektor.nama_sektor_penyaluran = \'Perdagangan\' THEN \'#D6292F\'
                            WHEN sektor.nama_sektor_penyaluran = \'Jasa\' THEN \'#6771DC\'
                            WHEN sektor.nama_sektor_penyaluran = \'Pertanian\' THEN \'#FF9900\'
                            WHEN sektor.nama_sektor_penyaluran = \'Kerajinan/Kriya\' THEN \'#265672\'
                            WHEN sektor.nama_sektor_penyaluran = \'Perkebunan\' THEN \'#0EA317\'
                            WHEN sektor.nama_sektor_penyaluran = \'Peternakan\' THEN \'#E722E7\'
                            ELSE \'#cccccc\'
                         END as color')
            )->where('mitra_binaan_pumk.status', 'selesai') // where mitra status selesai
            ->whereNull('mitra_binaan_details_pumk.deleted_at') // Exclude deleted records
            ->whereNull('sektor.deleted_at') // Exclude deleted records
            ->whereNull('mitra_binaan_pumk.deleted_at') // Exclude deleted records
            ->whereNull('lembaga_penyaluran_details_pumk.deleted_at') // Exclude deleted records
            ->groupBy('sektor.nama_sektor_penyaluran');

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
        $query = MitraBinaanDetailModels::join('sektor_penyaluran_pumk as sektor', 'mitra_binaan_details_pumk.id_sektor_penyaluran', '=', 'sektor.id')
            ->leftJoin('mitra_binaan_pumk', 'mitra_binaan_pumk.id', '=', 'mitra_binaan_details_pumk.id_mitra_binaan')
            ->leftJoin('lembaga_penyaluran_details_pumk', 'mitra_binaan_pumk.id_lembaga_penyalur_details', '=', 'lembaga_penyaluran_details_pumk.id')
            ->selectRaw('
                sektor.nama_sektor_penyaluran as label,
                SUM(mitra_binaan_details_pumk.jumlah_pembiayaan) as value,
                CASE
                     WHEN sektor.nama_sektor_penyaluran = \'Perdagangan\' THEN \'#D6292F\'
                     WHEN sektor.nama_sektor_penyaluran = \'Jasa\' THEN \'#6771DC\'
                     WHEN sektor.nama_sektor_penyaluran = \'Pertanian\' THEN \'#FF9900\'
                     WHEN sektor.nama_sektor_penyaluran = \'Kerajinan/Kriya\' THEN \'#265672\'
                     WHEN sektor.nama_sektor_penyaluran = \'Perkebunan\' THEN \'#0EA317\'
                     WHEN sektor.nama_sektor_penyaluran = \'Peternakan\' THEN \'#E722E7\'
                    ELSE \'#cccccc\'
                END as color
            ')->where('mitra_binaan_pumk.status', 'selesai') // where mitra status selesai
            ->whereNull('mitra_binaan_details_pumk.deleted_at') // Exclude deleted records
            ->whereNull('sektor.deleted_at') // Exclude deleted records
            ->whereNull('mitra_binaan_pumk.deleted_at') // Exclude deleted records
            ->whereNull('lembaga_penyaluran_details_pumk.deleted_at') // Exclude deleted records
            ->groupBy('sektor.nama_sektor_penyaluran');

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

        return response()->json($query);
    }

    public function getLembagaPenyalurList()
    {
        $query = LembagaPenyalurModels::all();
        return response()->json($query);
    }
}
