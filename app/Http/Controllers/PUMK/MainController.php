<?php

namespace App\Http\Controllers\PUMK;

use App\Domain\MasterData\Models\Location;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class MainController extends Controller
{
    public function getLocation(Request $request)
    {

        $type               = $request->input("type");
        $listProvince       = $request->input("provinceList");

        if ($type == "province"):
            $listProvince = Location::select(['province'])->distinct()->get()->toArray();

            if (empty($listProvince)) return [];

            return $listProvince;
        endif;

        if($type == "region"):

            $listDistrict = Location::select('city')->whereIn("province", $listProvince)->distinct()->get()->toArray();

            if (empty($listDistrict)) return [];

            return $listDistrict;
        endif;
    }

    public function getUser()
    {
        $user = Auth::user()->load('role');

        return response()->json($user);
    }
}
