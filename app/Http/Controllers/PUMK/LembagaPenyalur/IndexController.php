<?php

namespace App\Http\Controllers\PUMK\LembagaPenyalur;

use App\Domain\MasterData\Models\Location;
use App\Domain\PUMK\LembagaPenyalur\Models\LembagaPenyalurDetailsLocationsModels;
use App\Domain\PUMK\LembagaPenyalur\Models\LembagaPenyalurDetailsModels;
use App\Domain\PUMK\LembagaPenyalur\Models\LembagaPenyalurModels;
use App\Domain\PUMK\MasterData\Traits\NumbersFormat;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class IndexController extends Controller
{

    use NumbersFormat;

    public function Index()
    {
        return Inertia::render('PUMK/LembagaPenyalur/Index');
    }

    public function create()
    {
        return Inertia::render('PUMK/LembagaPenyalur/Create');
    }

    public function store(Request $request)
    {

        $formsData      = $request->input("form");
        $details        = $request->input("detail");
        $status         = $request->input("status");
        $curUser        = Auth::user();
        $saveData       = [];
        $saveDetails    = [];

        // Save data forms
        $saveData = [
            "nama_lembaga_penyalur"     => $formsData["nama_lembaga_penyalur"],
            "alamat_lembaga_penyalur"   => $formsData["alamat_lembaga_penyalur"],
            "nama_pic"                  => $formsData["nama_pic"],
            "nomor_telepone"            => "",
            "jabatan"                   => "",
            "nama_akun_rekening"        => $formsData["nama_akun_rekening"],
            "nama_bank"                 => $formsData["nama_bank"],
            "nomor_rekening_bank"       => $formsData["nomor_rekening_lembaga"],
            "kantor_cabang_bank"        => "",
            "created_by"                => $curUser->id,
            "updated_by"                => $curUser->id,
            "created_at"                => date("Y-m-d H:i:s")
        ];

        // Loops throughs details
        foreach ($details as $keyDetails => $valueDetails) :

            // Loops keys for validation
            if ($status == "selesai") :
                foreach ($valueDetails as $key => $value) :
                    if ($value == null || $value == 0) return response()->json(["messages" => "$key cannot be empty!"], 400);
                endforeach;
            endif;

            $saveDetails[$keyDetails] = [
                "lembaga_penyaluran_pumk_id"    => 0,
                "tahun_penyaluran"              => $valueDetails["tahunPenyaluran"],
                "jumlah_anggaran_pumk"          => $this->parseToDecimal($valueDetails["jumlahAnggaran"]),
                "created_by"                    => $curUser->id,
                "updated_by"                    => $curUser->id,
                "created_at"                    => date("Y-m-d H:i:s"),
                "wilayah"                       => [],
                "province"                      => [],
            ];

            // loops province
            foreach ($valueDetails["provinsiPenyaluran"] as $keyProv => $valueProv) :

                $saveDetails[$keyDetails]["province"][] = $valueProv["province"];

            endforeach;

            // loops wilayah
            foreach ($valueDetails["wilayahPenyaluran"] as $keyProv => $valueProv) :

                $saveDetails[$keyDetails]["wilayah"][] = $valueProv["city"];

            endforeach;


        endforeach;

        // Try to Save
        DB::beginTransaction();

        try {

            // Save Parents
            $saveLembaga = LembagaPenyalurModels::create($saveData);

            // Loops for save details
            foreach ($saveDetails as $keyDetails => $valueDetails) :

                // Save the details
                $detailsSave = LembagaPenyalurDetailsModels::create([
                    "lembaga_penyaluran_pumk_id"    => $saveLembaga->id,
                    "tahun_penyaluran"              => $valueDetails["tahun_penyaluran"],
                    "jumlah_anggaran_pumk"          => $this->parseToDecimal($valueDetails["jumlah_anggaran_pumk"]),
                    "created_by"                    => $curUser->id,
                    "updated_by"                    => $curUser->id,
                    "created_at"                    => date("Y-m-d H:i:s"),
                ]);

                $saveLocations = [];

                // Loops for wilayah and province
                foreach ($valueDetails["wilayah"] as $keyWil => $valueWil) :
                    foreach ($valueDetails["province"] as $keyProv => $valueProv) :
                        // Search wilayah and province
                        $searchId = Location::where("city", $valueWil)->where("province", $valueProv)->first();

                        if (empty($searchId->id)) continue;

                        $saveLocations[] = [
                            "lembaga_penyaluran_details_pumk_id" => $detailsSave->id,
                            "locations_id"  => $searchId->id,
                            "created_by"    => $curUser->id,
                            "updated_by"    => $curUser->id,
                            "created_at"    => date("Y-m-d H:i:s")
                        ];
                    endforeach;
                endforeach;

                // Save Location
                $saveLocationsDetail = LembagaPenyalurDetailsLocationsModels::insert($saveLocations);

            endforeach;

            DB::commit();
        } catch (\Throwable $th) {
            DB::rollback();
            return response()->json(["messages" => $th->getMessage()], 500);
        }
    }

    public function list(Request $request)
    {
        $query = LembagaPenyalurModels::query()
            ->join('lembaga_penyaluran_details_pumk', 'lembaga_penyaluran_pumk.id', '=', 'lembaga_penyaluran_details_pumk.lembaga_penyaluran_pumk_id')
            ->select(
                'lembaga_penyaluran_pumk.id',
                'lembaga_penyaluran_pumk.nama_lembaga_penyalur',
                'lembaga_penyaluran_pumk.nama_pic',
                'lembaga_penyaluran_pumk.alamat_lembaga_penyalur',
                DB::raw('SUM(lembaga_penyaluran_details_pumk.jumlah_anggaran_pumk) as jumlah_penyaluran_pumk')
            )
            ->groupBy(
                'lembaga_penyaluran_pumk.id',
                'lembaga_penyaluran_pumk.nama_lembaga_penyalur',
                'lembaga_penyaluran_pumk.nama_pic',
                'lembaga_penyaluran_pumk.alamat_lembaga_penyalur'
            );

        // Filter by search term if provided
        if ($request->has('search')) {
            $query->where('nama_lembaga_penyalur', 'like', '%' . $request->input('search') . '%')
                ->Orwhere('nama_pic', 'like', '%' . $request->input('search') . '%')
                ->Orwhere('alamat_lembaga_penyalur', 'like', '%' . $request->input('search') . '%');
        }

        $data = $query->paginate($request->get('per_page', 10));

        return [
            'data' => $data
        ];
    }

    public function detail($id)
    {

        if (empty($id)) :
            return redirect()->route("pumk.lembaga-penyalur.index");
        endif;

        // Get Detail PUMK
        $details = LembagaPenyalurModels::where("id", $id)->first();

        if (empty($details)) :
            return redirect()->route("pumk.lembaga-penyalur.index");
        endif;

        return Inertia::render("PUMK/LembagaPenyalur/Detail", [
            "details" => $details
        ]);
    }

    public function list_detail($id, Request $request)
    {
        $query = LembagaPenyalurDetailsModels::query()
            ->select(
                'lembaga_penyaluran_details_pumk.tahun_penyaluran',
                DB::raw('STRING_AGG(locations.province, \',\') as province'),
                DB::raw('STRING_AGG(locations.city, \',\') as city'),
                'lembaga_penyaluran_details_pumk.jumlah_anggaran_pumk as jumlah_anggaran'
            )
            ->where("lembaga_penyaluran_pumk_id", $id)
            ->join('lembaga_penyaluran_details_pumk_locations', 'lembaga_penyaluran_details_pumk.id', '=', 'lembaga_penyaluran_details_pumk_locations.lembaga_penyaluran_details_pumk_id')
            ->join('locations', 'lembaga_penyaluran_details_pumk_locations.locations_id', '=', 'locations.id')

            // Group by the tahun_penyaluran to aggregate the provinces and cities
            ->groupBy(
                'lembaga_penyaluran_details_pumk.tahun_penyaluran',
                'lembaga_penyaluran_details_pumk.jumlah_anggaran_pumk',
            );

        // Paginate the results
        $data = $query->paginate($request->get('per_page', 10));

        // Return the paginated data
        return [
            'data' => $data
        ];
    }
}
