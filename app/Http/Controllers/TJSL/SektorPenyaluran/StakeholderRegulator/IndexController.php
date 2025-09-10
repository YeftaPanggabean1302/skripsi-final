<?php

namespace App\Http\Controllers\TJSL\SektorPenyaluran\StakeholderRegulator;

use App\Domain\TJSL\SektorPenyaluran\Regulator\Progress;
use App\Domain\TJSL\SektorPenyaluran\Regulator\Realisasi;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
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

    public function getProgressBar(Request $request)
    {
        $year = $request->input('year', date('Y'));
        $month = $request->input('month', date('m'));
        if (strlen($month) === 1) {
            $month = '0' . $month;
        }

        // Get Latest Progress Data
        $latestRow = Progress::latest()->first();

        $row = Progress::where('month_year', $year . "_" . $month)
            ->first();

        if (!$row) {
            return response()->json([
                'realisasi' => 0,
                'komitmen' => 0,
                'percentage' => 0,
                'latestUpdate' => $latestRow && $latestRow->updated_at ? $latestRow->updated_at->format('d F Y H:i') . ' WIB' : null,
                'year' => $year,
            ]);
        }

       $percentage = $row->komitmen > 0 ? ($row->realisasi / $row->komitmen) * 100 : 0;

        return response()->json([
            'realisasi' => $row->realisasi ?? 0,
            'komitmen' => $row->komitmen ?? 0,
            'percentage' => round($percentage, 2),
            'latestUpdate' => $latestRow && $latestRow->updated_at ? $latestRow->updated_at->format('d F Y H:i') . ' WIB' : null,
            'year' => $year,
        ]);
    }

    public function getDonutChartData(Request $request)
    {
        $year = $request->input('year', date('Y'));

        // Use raw queries for better performance on large datasets
        // Calculate total realisasi only once
        $totalRealisasi = Realisasi::where('tahun', $year)->sum('realisasi');
        $totalRealisasi = $totalRealisasi > 0 ? $totalRealisasi : 1; // avoid division by zero

        // Partai Section: group by partai_id
        $partai = DB::table('sektor_penyaluran_regulator_donut_and_barchart_tjsl as realisasi')
            ->selectRaw('SUM(realisasi.realisasi) as total_nominal, stakeholder.partai_id, partai.nama, COUNT(DISTINCT realisasi.spm_pum_id) as count')
            ->join('stakeholder_tjsl as stakeholder', 'stakeholder.id', '=', 'realisasi.stakeholder_id')
            ->join('partai_tjsl as partai', 'partai.id', '=', 'stakeholder.partai_id')
            ->where('realisasi.tahun', $year)
            ->groupBy('stakeholder.partai_id', 'partai.nama')
            ->get()
            ->map(function ($item) use ($totalRealisasi) {
                $percentage = ($item->total_nominal / $totalRealisasi) * 100;
                return [
                    'name' => $item->nama,
                    'total' => round($percentage, 2),
                    'total_nominal' => (float) $item->total_nominal,
                    'count' => (int) $item->count,
                ];
            });

        // Wilayah Section: group by wilayah_id
        $wilayah = DB::table('sektor_penyaluran_regulator_donut_and_barchart_tjsl as realisasi')
            ->selectRaw('SUM(realisasi.realisasi) as total_nominal, wilayah.id, wilayah.nama, COUNT(DISTINCT realisasi.spm_pum_id) as count')
            ->join('wilayah_tjsl as wilayah', 'wilayah.id', '=', 'realisasi.wilayah_id')
            ->where('realisasi.tahun', $year)
            ->groupBy('wilayah.id', 'wilayah.nama')
            ->get()
            ->map(function ($item) use ($totalRealisasi) {
                $percentage = ($item->total_nominal / $totalRealisasi) * 100;
                return [
                    'name' => $item->nama,
                    'total' => round($percentage, 2),
                    'total_nominal' => (float) $item->total_nominal,
                    'count' => (int) $item->count,
                ];
            });

        // Sector Section: group by tema_id
        $sektor = DB::table('sektor_penyaluran_regulator_donut_and_barchart_tjsl as realisasi')
            ->selectRaw('SUM(realisasi.realisasi) as total_nominal, tema.id, tema.tema, COUNT(DISTINCT realisasi.spm_pum_id) as count')
            ->join('tema_tjsl as tema', 'tema.id', '=', 'realisasi.tema_id')
            ->where('realisasi.tahun', $year)
            ->groupBy('tema.id', 'tema.tema')
            ->get()
            ->map(function ($item) use ($totalRealisasi) {
                $percentage = ($item->total_nominal / $totalRealisasi) * 100;
                return [
                    'name' => $item->tema,
                    'total' => round($percentage, 2),
                    'total_nominal' => (float) $item->total_nominal,
                    'count' => (int) $item->count,
                ];
            });

        return response()->json([
            'partai' => $partai,
            'wilayah' => $wilayah,
            'sektor' => $sektor,
        ]);
    }

    public function getBarChartData(Request $request)
    {
        $curYear = (int)date('Y');
        $firstYear = (int)$request->input('firstYear', $curYear);
        $secondYear = (int)$request->input('secondYear', $curYear + 4);

        // Get all tema (sektor) names
        $temas = DB::table('tema_tjsl')->pluck('tema', 'id')->toArray();

        // Get all years in range
        $years = [];
        for ($y = $firstYear; $y <= $secondYear; $y++) {
            $years[] = $y;
        }

        // Get all tema_id used in the range
        $temaIds = DB::table('sektor_penyaluran_regulator_donut_and_barchart_tjsl')
            ->whereBetween('tahun', [$firstYear, $secondYear])
            ->distinct()
            ->pluck('tema_id')
            ->toArray();

        // Prepare categories (tema names)
        $categories = [];
        foreach ($temaIds as $tid) {
            $categories[] = $temas[$tid] ?? "Sektor $tid";
        }

        // Prepare series: one for each year, data is total realisasi per tema
        $series = [];
        foreach ($years as $year) {
            $data = [];
            foreach ($temaIds as $tid) {
                $total = DB::table('sektor_penyaluran_regulator_donut_and_barchart_tjsl')
                    ->where('tahun', $year)
                    ->where('tema_id', $tid)
                    ->sum('realisasi');
                $data[] = (float)$total;
            }
            $series[] = [
                'year' => (string)$year,
                'data' => $data,
            ];
        }

        return response()->json([
            'categories' => $categories,
            'series' => $series,
        ]);
    }
}
