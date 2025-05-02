<?php

namespace App\Http\Controllers\TJSL\MemoPayung;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;

class IndexController extends Controller
{
    public function Index()
    {
        return Inertia::render('TJSL/MemoPayung/Index');
    }

    public function list(Request $request)
    {
        // Generate dummy data with the same structure as Eloquent pagination
        $perPage = $request->input('per_page', 10);
        $page = $request->input('page', 1);

        $dummyData = [];
        for ($i = 1; $i <= 50; $i++) {
            $dummyData[] = [
            'id' => $i,
            'tahun' => 2020 + ($i % 5),
            'nomor_memo' => 'MP-' . str_pad($i, 4, '0', STR_PAD_LEFT),
            'perihal_memo' => 'Perihal Memo ' . $i,
            'tanggal_memo' => date('Y-m-d', strtotime("-$i days")),
            'status' => $i % 2 === 0 ? 'selesai' : 'draft',
            ];
        }

        $offset = ($page - 1) * $perPage;
        $paginatedData = array_slice($dummyData, $offset, $perPage);

        $data = [
            'current_page' => $page,
            'data' => $paginatedData,
            'per_page' => $perPage,
            'total' => count($dummyData),
            'last_page' => ceil(count($dummyData) / $perPage),
        ];


        return [
            'data' => $data
        ];
    }
}
