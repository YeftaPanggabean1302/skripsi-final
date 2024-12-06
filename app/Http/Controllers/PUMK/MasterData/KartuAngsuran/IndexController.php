<?php

namespace App\Http\Controllers\PUMK\MasterData\KartuAngsuran;

use App\Domain\PUMK\LembagaPenyalur\Models\LembagaPenyalurDetailsLocationsModels;
use App\Domain\PUMK\LembagaPenyalur\Models\LembagaPenyalurDetailsModels;
use App\Domain\PUMK\LembagaPenyalur\Models\LembagaPenyalurModels;

use App\Domain\MasterData\Models\Location;
use App\Domain\PUMK\MasterData\Traits\LogHistoryTraits;
use App\Domain\PUMK\MasterData\Traits\NumbersFormat;
use App\Domain\PUMK\MasterData\Models\HistoryLogModels;
use App\Domain\PUMK\MasterData\Models\KartuAngsuran;
use App\Domain\PUMK\MasterData\Models\KartuAngsuranDetail;
use App\Domain\PUMK\MasterData\Models\KartuAngsuranJadwal;
use App\Domain\PUMK\MasterData\Models\MitraBinaanModels;
use App\Http\Controllers\Controller;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;
use ZipArchive;

class IndexController extends Controller
{
    use LogHistoryTraits;
    use NumbersFormat;
    public function index()
    {
        return Inertia::render('PUMK/MasterData/KartuAngsuran/Index');
    }
    public function list(Request $request)
    {
        $query = KartuAngsuran::query()
            ->select(
                'kartu_angsuran_pumk.*',
                'details.tahun_penyaluran',
                'details.jumlah_anggaran_pumk',
                'lembaga.nama_lembaga_penyalur'
            )
            ->leftJoin('lembaga_penyaluran_details_pumk as details', 'kartu_angsuran_pumk.id_lembaga_penyalur_details', '=', 'details.id')
            ->leftJoin('lembaga_penyaluran_pumk as lembaga', 'details.lembaga_penyaluran_pumk_id', '=', 'lembaga.id');

        // Filter by search term if provided
        if ($request->has('search')) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('kartu_angsuran_pumk.suku_bunga', 'like', '%' . $search . '%')
                    ->orWhere('kartu_angsuran_pumk.jangka_waktu_pembayaran', 'like', '%' . $search . '%')
                    ->orWhere('kartu_angsuran_pumk.angsuran', 'like', '%' . $search . '%')
                    ->orWhere('kartu_angsuran_pumk.status', 'like', '%' . $search . '%')
                    ->orWhere('details.tahun_penyaluran', 'like', '%' . $search . '%')
                    ->orWhere('details.jumlah_anggaran_pumk', 'like', '%' . $search . '%')
                    ->orWhere('lembaga.nama_lembaga_penyalur', 'like', '%' . $search . '%')
                    ->orWhere('kartu_angsuran_pumk.created_at', 'like', '%' . $search . '%')
                    ->orWhere('kartu_angsuran_pumk.updated_at', 'like', '%' . $search . '%');
            });
        }

        // Filter by year (using `tahun_penyaluran` or `created_at`/`updated_at`) if provided
        if ($request->has('year') && !empty($request->input('year'))) {
            $year = $request->input('year');
            $query->where(function ($q) use ($year) {
                $q->where('details.tahun_penyaluran', $year)
                    ->orWhereYear('kartu_angsuran_pumk.created_at', $year)
                    ->orWhereYear('kartu_angsuran_pumk.updated_at', $year);
            });
        }

        $data = $query->orderBy('kartu_angsuran_pumk.id_kartu_angsuran', "DESC")->paginate($request->get('per_page', 10));

        // Rename `id_kartu_angsuran` to `id` in the response
        $modifiedData = $data->getCollection()->map(function ($item) {
            $item->id = $item->id_kartu_angsuran; // Add `id` key
            unset($item->id_kartu_angsuran);      // Remove `id_kartu_angsuran`
            return $item;
        });

        // Replace the collection in the paginator with the modified collection
        $data->setCollection($modifiedData);

        return response()->json([
            'data' => $data
        ]);
    }
    public function create()
    {
        return Inertia::render('PUMK/MasterData/KartuAngsuran/Create');
    }
    public function store(Request $request)
    {
        $formsData          = $request->input("form");
        $tableDetail        = $request->input("detail");
        $tableDetailsJadwal = $request->input("detailJadwal");
        $status             = $request->input("status");
        $curUser            = Auth::user();
        $saveData           = [];
        $saveDetails        = [];

        // dd($tableDetail);
        // Save data forms
        $saveData = [
            "id_lembaga_penyalur_details"   => $formsData['lembaga_penyaluran_details_id'], // Assuming you associate details with this ID
            "suku_bunga"                    => $formsData["suku_bunga"],
            "jangka_waktu_pembayaran"       => $formsData["jangka_waktu"],
            "angsuran"                      => $formsData["periode_pembayaran"],
            "grace_periode"                 => (int) $formsData["grace_periode"],
            "total_bayar_ke_SMI"            => $this->parseToDecimal($formsData["total_bayar_ke_SMI"]),
            "status"                        => $status,
            // "created_by"                    => 1,
            // "updated_by"                    => $curUser->id,
            "created_at"                    => now(),
            // "updated_at"                    => now(),
        ];

        // Save rows for kartu_angsuran_pumk and kartu_angsuran_details_pumk
        $saveAngsuran = [];
        $saveAngsuranDetails = [];

        // dd($saveData);
        foreach ($tableDetail as $keyDetail => $detail) {
            // Save the main kartu_angsuran_pumk
            $saveAngsuran[] = [
                "angsuran_ke"                   => $detail["angsuran_ke"],
                "bulan"                         => $detail["bulan"],
                "bunga"                         => $detail["bunga"],
                "pokok"                         => $this->parseToDecimal($detail["pokok"]),
                "nilai_angsuran_per_bulan"      => $this->parseToDecimal($detail["nilai_angsuran_per_bulan"]),
                "jasa_admin_porsi_BUMN"         => $this->parseToDecimal($detail["jasa_admin_porsi_BUMN"]),
                "jasa_admin_porsi_BAV_PMVD"     => $this->parseToDecimal($detail["jasa_admin_porsi_BAV_PMVD"]),
                "total_bayar_ke_SMI"            => $this->parseToDecimal($detail["total_bayar_ke_SMI"]),
                "sisa_pokok"                    => $this->parseToDecimal($detail["sisa_pokok"]),
                // "created_by"                    => $curUser->id,
                // "updated_by"                    => $curUser->id,
                "created_at"                    => now(),
                // "updated_at"                    => now(),
            ];
        }

        // dd($saveAngsuran);
        foreach ($tableDetailsJadwal as $keyJadwal => $jadwal) {
            // Save kartu_angsuran_details_pumk
            $saveAngsuranDetails[] = [
                // "id_kartu_angsuran"             => $jadwal['id'],  // Assuming you associate with the right row ID
                "angsuran_ke"                   => (int)  $jadwal['angsuran_ke'],
                "bulan"                         => (int)  $jadwal['bulan'],
                "bunga"                         => (int)  $jadwal['bunga'],
                "pokok"                         => $this->parseToDecimal($jadwal['pokok']),
                "nilai_angsuran_per_bulan"      => $this->parseToDecimal($jadwal['nilai_angsuran_per_bulan']),
                "jasa_admin_porsi_BUMN"         => $this->parseToDecimal($jadwal['jasa_admin_porsi_BUMN']),
                "jasa_admin_porsi_BAV_PMVD"     => $this->parseToDecimal($jadwal['jasa_admin_porsi_BAV_PMVD']),
                "total_bayar_ke_SMI"            => $this->parseToDecimal($jadwal['total_bayar_ke_SMI']),
                "sisa_pokok"                    => $this->parseToDecimal($jadwal['sisa_pokok']),
                "jatuh_tempo"                   => date($jadwal['jatuh_tempo']),
                // "created_by"                    => $curUser->id,
                // "updated_by"                    => $curUser->id,
                "created_at"                    => now(),
                "updated_at"                    => now(),
            ];
        }
        // dd($saveAngsuranDetails);
        DB::beginTransaction();

        try {
            // Save the main data
            $saveLembaga =
                KartuAngsuran::create($saveData);
            // dd( $saveLembaga);

            // Add the id_angsuran to each item in saveAngsuran
            $idAngsuran = $saveLembaga->id; // Get the ID of the created record
            foreach ($saveAngsuran as &$angsuran) {
                $angsuran['id_kartu_angsuran'] = $idAngsuran;
            }

            foreach ($saveAngsuranDetails as &$angsuran) {
                $angsuran['id_kartu_angsuran'] = $idAngsuran;
            }

            // Insert into kartu_angsuran_pumk
            // dd($saveAngsuran);
            KartuAngsuranDetail::insert($saveAngsuran);

            // // Insert into kartu_angsuran_details_pumk
            KartuAngsuranJadwal::insert($saveAngsuranDetails);

            // // Log the action
            $saveLog = $this->saveLog('kartu_angusran_pumk', $saveLembaga->id, "create new record status: ". $status ,   $curUser->id);

            // // Commit the transaction
            DB::commit();
            // dd("tes");
            return redirect()->route("pumk.kartu-angsuran.index")->with('success', 'Data saved successfully!');
        } catch (\Throwable $th) {
            DB::rollback();
            dd('sini ' . $th->getMessage());
            Log::error('Error updating Lembaga Penyalur: ' . $th->getMessage());
            return redirect()->route('pumk.kartu-angsuran.index')->with('error', 'Something went wrong!');
        }
    }
    public function detail($id)
    {

        if (empty($id)) :
            return redirect()->route("pumk.kartu-angsuran.index");
        endif;

        // Get Detail PUMK
        // $details = KartuAngsuran::where("id_kartu_angsuran", $id)->first();
        // $details = KartuAngsuran::query()
        // ->select('kartu_angsuran_pumk.*', 'details.*')
        // ->leftJoin('lembaga_penyaluran_details_pumk as details', 'kartu_angsuran_pumk.id_lembaga_penyalur_details', '=', 'details.id')
        // ->where('kartu_angsuran_pumk.id_kartu_angsuran', $id)
        // ->first();
        $details = KartuAngsuran::query()
            ->select(
                'kartu_angsuran_pumk.*',
                'details.tahun_penyaluran',
                'details.jumlah_anggaran_pumk',
                'lembaga.nama_lembaga_penyalur',
                'lembaga.alamat_lembaga_penyalur',
                // 'lembaga.nama_pic',
                // 'lembaga.nomor_telepone',
                // 'lembaga.npwp',
                // 'lembaga.nib'
            )
            ->leftJoin('lembaga_penyaluran_details_pumk as details', 'kartu_angsuran_pumk.id_lembaga_penyalur_details', '=', 'details.id')
            ->leftJoin('lembaga_penyaluran_pumk as lembaga', 'details.lembaga_penyaluran_pumk_id', '=', 'lembaga.id')
            ->where('kartu_angsuran_pumk.id_kartu_angsuran', $id)
            ->first();

        if (empty($details)) :
            return redirect()->route("pumk.kartu-angsuran.index");
        endif;

        // dd($details);
        return Inertia::render("PUMK/MasterData/KartuAngsuran/Detail", [
            "details" => $details
        ]);
    }
    public function detailAngsuran($id)
    {
        if (empty($id)) :
            return redirect()->route("pumk.kartu-angsuran.index");
        endif;

        $angsuranDetails = DB::table('kartu_angsuran_details_pumk')
            ->where('id_kartu_angsuran', $id)
            ->get();
        // dd($angsuranDetails);

        if (empty($angsuranDetails)) :
            return redirect()->route("pumk.kartu-angsuran.index");
        endif;

        return [
            "data" => [
                "data" => $angsuranDetails
            ]
        ];
    }
    public function jadwalAngsuran($id)
    {

        if (empty($id)) :
            return redirect()->route("pumk.kartu-angsuran.index");
        endif;

        $angsuranDetails = DB::table('jadwal_angsuran_pumk')
            ->where('id_kartu_angsuran', $id)
            ->get();

        if (empty($angsuranDetails)) :
            return redirect()->route("pumk.kartu-angsuran.index");
        endif;

        // dd($details);
        return [
            "data" => [
                "data" => $angsuranDetails
            ]
        ];
    }
    public function uploadPayment(Request $request)
    {

        // dd($request->input('form'), $request->file('form'));
        $formData   = $request->input('form');
        $fileData   = $request->file('form');
        // $status     = $request->input("status");
        $fileNames = [];

        // if (empty($formData) && empty($fileData)) return;

        // dd($formData);
        // $save_data = [
        //     'tanggal_bayar'        => $formData['tanggal_bayar'],
        //     // 'nama_file_bast'            => $formData['nama_file'],
        //     // 'pihak_pertama'             => $formData['pihak_pertama'],
        //     // 'pihak_kedua'               => $formData['pihak_kedua'],
        //     // "jumlah_anggaran_pumk"      => (int)$formData["jumlah_anggaran_pumk"],
        //     // "upload_file"               => json_encode($fileNames),
        //     // "status"                    => $status,
        //     // "created_by"                => 1,
        //     // "updated_by"                => 1,
        //     "created_at"                => date("Y-m-d H:i:s"),
        //     // "updated_at"                => date("Y-m-d H:i:s")
        // ];

        // if (!empty($fileData)):

        //     foreach ($fileData["upload_bukti_bayar"] as $key => $value) :
        //         $fileNames[] = $value->getClientOriginalName();
        //         $path = $value->storeAs('uploads', $value->getClientOriginalName(), 'public'); // Store in the public/uploads directory
        //     // dd( $path);
        //     endforeach;

        //     $save_data["upload_bukti_bayar"] = json_encode($fileNames);
        // endif;

        // DB::beginTransaction();

        try {
            // dd($formData['tanggal_bayar']." ".$save_data['upload_bukti_bayar']);
            // Save data
            foreach ($fileData["upload_bukti_bayar"] as $key => $value) :
                $fileNames[] = $value->getClientOriginalName();
                $path = $value->storeAs('uploads', $value->getClientOriginalName(), 'public'); // Store in the public/uploads directory
            // dd( $path);
            endforeach;

            //             $datasu = KartuAngsuranJadwal::where('id_jadwal_angsuran', $formData["id_jadwal_angsuran"])->first();
            // // dd($datasu);
            //             $datasu->update(['bulan' => 1]);
            $jadwal = DB::table('jadwal_angsuran_pumk')
            ->where('id_jadwal_angsuran', $formData['id_jadwal_angsuran'])
            ->first();

            if ($jadwal) {
                $status = $formData['tanggal_bayar'] <= $jadwal->jatuh_tempo ? 'tepat waktu' : 'terlambat';
            
                DB::table('jadwal_angsuran_pumk')
                    ->where('id_jadwal_angsuran', $formData['id_jadwal_angsuran'])
                    ->update([
                        'tanggal_bayar' => $formData['tanggal_bayar'],
                        'upload_bukti_bayar' => json_encode((array) $fileNames, JSON_UNESCAPED_UNICODE),
                        'status' => $status,
                    ]);
            }
            // DB::table('jadwal_angsuran_pumk')
            //     ->where('id_jadwal_angsuran', $formData["id_jadwal_angsuran"])
            //     ->update([
            //         'tanggal_bayar' => $formData['tanggal_bayar'],
            //         'upload_bukti_bayar' => json_encode((array) $fileNames, JSON_UNESCAPED_UNICODE),
            //         'status' => $formData['tanggal_bayar'] <= $formData['jatuh_tempo'] ? 'Tepat Waktu' : 'Terlambat',
            //     ]);



            // if ($datasu != null) {
            //     // $datasu->upload_bukti_bayar = json_encode($fileNames);
            //     $datasu->bulan = 1;
            //     // $datasu->tanggal_bayar = date('Y-m-d', strtotime($formData['tanggal_bayar']));
            //     $datasu->save();
            // }

            // ->update($save_data);
            // Save Log
            $saveLog = $this->saveLog('jadwal_kartu_angsuran',  $formData["id_jadwal_angsuran"], "create new record status : ", 1);

            DB::commit();
            return redirect()->route('pumk.kartu-angsuran.index')->with('success', 'Data saved successfully!');
        } catch (\Throwable $th) {
            DB::rollBack();

            Log::error('Error upload file: ' . $th->getMessage());

            return redirect()->route("pumk.kartu-angsuran.index")->with('error', 'Something went wrong!');
        }

        return redirect()->route("pumk.kartu-angsuran.index");
    }
    public function download($id)
    {

        // Find data
        $search = KartuAngsuran::find($id);
        $fileNotExist = [];

        if (empty($search)) return redirect()->route("pumk.kartu-angsuran.index")->with('error', 'Data not found!');

        // Check if file exist
        $files = json_decode($search->upload_file);

        if (empty($files)) return redirect()->route("pumk.kartu-angsuran.index")->with('error', 'No file can be downloaded!');

        foreach ($files as $key => $file) :

            // Check if exist files
            $fullPath = public_path('storage/uploads/' . $file);

            if (!File::exists($fullPath)) :
                $fileNotExist[] = $file;
            endif;

        endforeach;

        if (count($fileNotExist) === count($files)) return redirect()->route("pumk.kartu-angsuran.index")->with('error', 'No file can be downloaded!');

        // Create a new zip file
        $zip = new ZipArchive();
        $zipFileName = 'bast' . $search->nama_file_bast . '.zip';
        $zipFilePath = storage_path('app/public/' . $zipFileName);

        if ($zip->open($zipFilePath, ZipArchive::CREATE) !== TRUE) {
            return redirect()->route("pumk.kartu-angsuran.index")->with('error', 'Failed to create zip file!');
        }

        // Add files to the zip archive
        foreach ($files as $file) {
            // Get the full path to the file in public/storage/uploads
            $fullPath = public_path('storage/uploads/' . $file);

            // Add file to the zip with its base name (without the full path)
            $zip->addFile($fullPath, basename($fullPath));
        }

        // Close the zip file
        $zip->close();

        $saveLog = $this->saveLog('kartu-angsuran_pumk', $id, "downloaded file : " . $file, 1);
        // Return the zip file as a download response
        return response()->download($zipFilePath)->deleteFileAfterSend(true);
    }
    public function edit($id)
    {
        // get Details data
        $parentsData = KartuAngsuran::where('id_kartu_angsuran', $id)->first();
        $tables = [];

        if (empty($parentsData)) return redirect()->route("pumk.kartu-angsuran.index");

        // Serialize tables details
        // $detailObject  = $parentsData->lembaga_penyaluran_details;
        

         // Get kartu_angsuran_details_pumk data
        $details = DB::table('kartu_angsuran_details_pumk')
        ->where('id_kartu_angsuran', $id)
        ->get();

        // Get jadwal_angsuran_pumk data
        $jadwal = DB::table('jadwal_angsuran_pumk')
        ->where('id_kartu_angsuran', $id)
        ->get();

        $firstDetail = $parentsData->first();
        if ($firstDetail) {
            $tahunPenyaluran = DB::table('lembaga_penyaluran_details_pumk')
                ->select('tahun_penyaluran')
                ->where('id', $firstDetail->id_lembaga_penyalur_details)
                ->value('tahun_penyaluran');
            $idPenyaluran = DB::table('lembaga_penyaluran_details_pumk')
                ->select('lembaga_penyaluran_pumk_id')
                ->where('id', $firstDetail->id_lembaga_penyalur_details)
                ->value('lembaga_penyaluran_pumk_id');
            $jumlahAnggaran = DB::table('lembaga_penyaluran_details_pumk')
                ->select('jumlah_anggaran_pumk')
                ->where('id', $firstDetail->id_lembaga_penyalur_details)
                ->value('jumlah_anggaran_pumk');
            
            $namaLembagaPenyalur = DB::table('lembaga_penyaluran_pumk')
            ->select('nama_lembaga_penyalur')
            ->where('id', $idPenyaluran)
            ->value('nama_lembaga_penyalur');
            // Insert tahun_penyaluran into parent data
            $parentsData->tahun_penyaluran = $tahunPenyaluran ?? null;
            $parentsData->lembaga_penyaluran_pumk_id = $idPenyaluran ?? null;
            $parentsData->nama_lembaga = $namaLembagaPenyalur ?? null;
            $parentsData->jumlah_anggaran_pumk = $jumlahAnggaran ?? null;
        }

        // foreach ($detailObject as $keyDetails => $valueDetails) :

        //     $tables[$keyDetails]["id"]                  = $valueDetails->id;
        //     $tables[$keyDetails]["active"]              = (empty($valueDetails->assessment_pumk->id)) ? false : true;
        //     $tables[$keyDetails]["tahunPenyaluran"]     = $valueDetails->tahun_penyaluran;
        //     $tables[$keyDetails]["jumlahAnggaran"]      =  $this->formatThousand($valueDetails->jumlah_anggaran_pumk);
        //     $tables[$keyDetails]["wilayahPenyaluran"]   = [];
        //     $tables[$keyDetails]["provinsiPenyaluran"]  = [];

        //     foreach ($valueDetails->lembaga_penyaluran_details_location as $keyLoc => $valueLoc) :

        //         // Get locations details
        //         $locationDetails = $valueLoc->locations;

        //         // Ensure the province is not added more than once for the same keyDetails
        //         if (!in_array($locationDetails->province, array_column($tables[$keyDetails]["provinsiPenyaluran"], 'province'))) {
        //             // Add the province if not already present
        //             $tables[$keyDetails]["provinsiPenyaluran"][] = ['province' => $locationDetails->province];
        //         }

        //         // Ensure the city is not added more than once for the same keyDetails
        //         if (!in_array($locationDetails->city, array_column($tables[$keyDetails]["wilayahPenyaluran"], 'city'))) {
        //             // Add the city if not already present
        //             $tables[$keyDetails]["wilayahPenyaluran"][] = ['city' => $locationDetails->city];
        //         }
        //     endforeach;

        // endforeach;
        // dd($parentsData);
        // $processedData = $this->processParentData($parentsData);

        return Inertia::render('PUMK/MasterData/KartuAngsuran/Edit', [
            "data" => $parentsData,
            // "table" => $tables
            'details' => $details,
            'jadwal' => $jadwal,
        ]);
    }

    private function processParentData($parentsData)
    {
        // Example of processing or modifying parent data

        // $parentsData->totalDetails = count($details); // Add a field for the total number of details
        // $parentsData->totalJadwal = count($jadwal);   // Add a field for the total number of jadwal

        // Further processing can be done here...
        dd($parentsData); // Return the modified parent data
    }

    public function update(Request $request)
    {
        $formsData          = $request->input("form");
        $tableDetail        = $request->input("detail");
        $tableDetailsJadwal = $request->input("detailJadwal");
        $status             = $request->input("status");
        $curUser            = Auth::user();
        $saveData           = [];
        $saveDetails        = [];

        // dd($formsData);
        // Save data forms
        $saveData = [
            "id_lembaga_penyalur_details"   => (int) $formsData['id'], // Assuming you associate details with this ID
            "suku_bunga"                    => $formsData["suku_bunga"],
            "jangka_waktu_pembayaran"       => $formsData["jangka_waktu"],
            "angsuran"                      => $formsData["periode_pembayaran"],
            "status"                        => $status,
            // "created_by"                    => 1,
            // "updated_by"                    => $curUser->id,
            "created_at"                    => now(),
            // "updated_at"                    => now(),
        ];

        // Save rows for kartu_angsuran_pumk and kartu_angsuran_details_pumk
        $saveAngsuran = [];
        $saveAngsuranDetails = [];

        // dd($formsData);
        foreach ($tableDetail as $keyDetail => $detail) {
            // Save the main kartu_angsuran_pumk
            $saveAngsuran[] = [
                "angsuran_ke"                   => $detail["angsuran_ke"],
                "bulan"                         => $detail["bulan"],
                "pokok"                         => (int) $detail["pokok"],
                "nilai_angsuran_per_bulan"      => (int) $detail["nilai_angsuran_per_bulan"],
                "jasa_admin_porsi_BUMN"         => (int) $detail["jasa_admin_porsi_BUMN"],
                "jasa_admin_porsi_BAV_PMVD"     => (int) $detail["jasa_admin_porsi_BAV_PMVD"],
                "total_bayar_ke_SMI"            => (int) $detail["total_bayar_ke_SMI"],
                "sisa_pokok"                    => (int) $detail["sisa_pokok"],
                // "created_by"                    => $curUser->id,
                // "updated_by"                    => $curUser->id,
                "created_at"                    => now(),
                // "updated_at"                    => now(),
            ];
        }

        // dd($tableDetailsJadwal);
        foreach ($tableDetailsJadwal as $keyJadwal => $jadwal) {
            // Save kartu_angsuran_details_pumk
            $saveAngsuranDetails[] = [
                // "id_kartu_angsuran"             => $jadwal['id'],  // Assuming you associate with the right row ID
                "angsuran_ke"                   => (int)  $jadwal['angsuran_ke'],
                "bulan"                         => (int)  $jadwal['bulan'],
                "pokok"                         => (int)  $jadwal['pokok'],
                "nilai_angsuran_per_bulan"      => (int)  $jadwal['nilai_angsuran_per_bulan'],
                "jasa_admin_porsi_BUMN"         => (int)  $jadwal['jasa_admin_porsi_BUMN'],
                "jasa_admin_porsi_BAV_PMVD"     => (int)  $jadwal['jasa_admin_porsi_BAV_PMVD'],
                "total_bayar_ke_SMI"            => (int)  $jadwal['total_bayar_ke_SMI'],
                "sisa_pokok"                    => (int)  $jadwal['sisa_pokok'],
                "jatuh_tempo"                   => date($jadwal['jatuh_tempo']),
                // "created_by"                    => $curUser->id,
                // "updated_by"                    => $curUser->id,
                "created_at"                    => now(),
                "updated_at"                    => now(),
            ];
        }

        DB::beginTransaction();

        try {
            // Save the main data
            // dd($saveData);
            $saveLembaga =
                KartuAngsuran::create($saveData);
            // dd( $saveLembaga);

            // Add the id_angsuran to each item in saveAngsuran
            $idAngsuran = $saveLembaga->id; // Get the ID of the created record
            foreach ($saveAngsuran as &$angsuran) {
                $angsuran['id_kartu_angsuran'] = $idAngsuran;
            }

            foreach ($saveAngsuranDetails as &$angsuran) {
                $angsuran['id_kartu_angsuran'] = $idAngsuran;
            }

            // Insert into kartu_angsuran_pumk
            // dd($saveAngsuran);
            KartuAngsuranDetail::insert($saveAngsuran);

            // // Insert into kartu_angsuran_details_pumk
            KartuAngsuranJadwal::insert($saveAngsuranDetails);

            // // Log the action
            $saveLog = $this->saveLog('kartu_angusran_pumk', $saveLembaga->id, "create new record", $curUser->id);

            // // Commit the transaction
            DB::commit();
            dd("tes");
            return redirect()->route("pumk.kartu-angsuran.index")->with('success', 'Data saved successfully!');
        } catch (\Throwable $th) {
            DB::rollback();
            dd('sini ' . $th->getMessage());
            Log::error('Error updating Lembaga Penyalur: ' . $th->getMessage());
            return redirect()->route('pumk.kartu-angsuran.index')->with('error', 'Something went wrong!');
        }
    }

    public function delete($id)
    {
        // Save Parents
        // $kartuAngsuran = KartuAngsuran::find($id);
        // $kartuAngsuranDetail = KartuAngsuranDetail::find($id);
        // $kartuAngsuranJadwal = KartuAngsuranJadwal::find($id);
        // dd($kartuAngsuran);
        // if (empty($kartuAngsuran)) return;

        DB::beginTransaction();

        try {

            KartuAngsuranDetail::where('id_kartu_angsuran', $id)->delete();

            // Delete all related records in jadwal_angsuran_pumk
            KartuAngsuranJadwal::where('id_kartu_angsuran', $id)->delete();
    
            // Delete the parent record in kartu_angsuran_pumk
            KartuAngsuran::where('id_kartu_angsuran', $id)->delete();

            DB::commit();
            // dd('tes');
            return true;
        } catch (\Throwable $th) {
            DB::rollBack();
            return false;
            //throw $th;
        }
    }

    public function getHistoryLogs($id)
    {
        // $query = HistoryLogModels::where('modules', 'verifikasi_pumk')->get();
        $query = HistoryLogModels::where('ids_primary_module', $id)->where("modules", "kartu_angsuran_pumk")->orderBy("created_at", "DESC")->get();
        
        // dd($query);
        return [
            'data' => $query
        ];
    }
}
