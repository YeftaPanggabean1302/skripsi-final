<?php

namespace App\Http\Controllers\TJSL\SektorPenyaluran\StakeholderUmum;

use App\Domain\TJSL\MasterData\Models\Stakeholder;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;

class IndexController extends Controller
{

    public function index()
    {
        $currentYear = date('Y');

        return Inertia::render('TJSL/SektorPenyaluran/StakeholderUmum/Index', [
            'year' => $currentYear
        ]);
    }

    public function getDataTotalBantuan(Request $request)
    {
        $dataBantuanTJSLperStakeholder = Stakeholder::all();
        $year = $request->tahun ?? null;

        $data = [];
        foreach ($dataBantuanTJSLperStakeholder as $stakeholder) {
            $data = array_merge($data, $stakeholder->dataBantuanStakeholer($year));
        }

        $groupedData = [];
        $totalKeseluruhan = array_sum(array_column($data, 'termins_jumlah_sum'));

        foreach ($data as $item) {
            $nama = $item['nama'];
            $jumlah = $item['termins_jumlah_sum'] ?? 0;
            if (!isset($groupedData[$nama])) {
            $groupedData[$nama] = [
                'name' => $nama,
                'total' => 0,
                'y' => 0,
            ];
            }
            $groupedData[$nama]['total'] += $jumlah;
        }

        // Hitung persentasi
        foreach ($groupedData as $nama => &$value) {
            $value['y'] = $totalKeseluruhan > 0 ? round(($value['total'] / $totalKeseluruhan) * 100, 2) : 0;
        }
        unset($value);

        return $groupedData ? array_values($groupedData) : [];
    }

    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\Response
     */
    public function store(Request $request)
    {
        //
    }

    public function show(Request $request, $id)
    {
        dd($request->all(), $id);
    }

    /**
     * Show the form for editing the specified resource.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function edit($id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function update(Request $request, $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function destroy($id)
    {
        //
    }
}
