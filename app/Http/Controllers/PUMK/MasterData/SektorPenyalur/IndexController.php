<?php

namespace App\Http\Controllers\PUMK\MasterData\SektorPenyalur;

use App\Domain\PUMK\MasterData\Models\SektorPenyalurModels;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;

class IndexController extends Controller
{
    public function list(Request $request)
    {
        $query = SektorPenyalurModels::query();

        $data = $query->orderBy('id', "DESC")->paginate($request->get('per_page', 10));

        return [
            'data' => $data
        ];
    }

    public function listNew() {

        $list = SektorPenyalurModels::all();
        $datas = [];

        // reserialized
        foreach ($list as $key => $value) :
            $datas[] = [
                "value" => $value->id,
                "label" => $value->nama_sektor_penyaluran
            ];
        endforeach;

        return $datas;
    }
}
