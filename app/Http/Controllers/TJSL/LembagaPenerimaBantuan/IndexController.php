<?php

namespace App\Http\Controllers\TJSL\LembagaPenerimaBantuan;

use App\Domain\MasterData\Models\Location;
use App\Domain\TJSL\LogHistory\Models\LogHistoryTjsl;
use App\Domain\TJSL\LogHistory\Traits\LogHistoryTjslTraits;
use App\Domain\TJSL\MasterData\Models\KriteriaLembagaPenyalur;
use App\Domain\TJSL\MasterData\Models\LembagaPenerimaBantuan;
use App\Domain\TJSL\MasterData\Models\LembagaPenyalurPenerimaBantuanList;
use App\Domain\TJSL\MasterData\Models\MasterLembagaPenyalur;
use App\Domain\TJSL\MasterData\Models\Proposal;
use App\Domain\TJSL\MasterData\Models\ProposalLembagaPenerima;
use App\Domain\TJSL\MasterData\Models\ProposalLembagaPenyalur;
use App\Domain\TJSL\MasterData\Models\Wilayah;
use App\Http\Controllers\Controller;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;
use ZipArchive;

class IndexController extends Controller
{
    use LogHistoryTjslTraits;

    public function Index()
    {

        return Inertia::render('TJSL/MasterData/LembagaPenerimaBantuan/Index');
    }

    // public function list(Request $request)
    // {
    //     // Dummy data array
    //     $dummyData = [];
    //     $names = [
    //         'Yayasan Peduli Bangsa', 'Lembaga Sosial Sejahtera', 'Komunitas Harapan Baru',
    //         'Yayasan Cinta Kasih', 'Lembaga Kesejahteraan Rakyat', 'Komunitas Inspirasi Muda',
    //         'Yayasan Anak Bangsa', 'Lembaga Harapan Sejahtera', 'Komunitas Peduli Sesama',
    //         'Yayasan Cahaya Hati', 'Lembaga Sosial Mandiri', 'Komunitas Berbagi Rezeki',
    //         'Yayasan Bina Insan', 'Lembaga Peduli Umat', 'Komunitas Sahabat Muda',
    //         'Yayasan Kasih Ibu', 'Lembaga Karya Bakti', 'Komunitas Pemuda Mandiri',
    //         'Yayasan Lentera Bangsa', 'Lembaga Sosial Cemerlang', 'Komunitas Tangan Terbuka',
    //         'Yayasan Asa Bangsa', 'Lembaga Peduli Anak', 'Komunitas Inspirasi Bangsa',
    //         'Yayasan Bintang Timur', 'Lembaga Kesejahteraan Sosial', 'Komunitas Berbagi Kasih',
    //         'Yayasan Pelita Hati', 'Lembaga Sosial Peduli', 'Komunitas Anak Negeri',
    //         'Yayasan Harapan Baru', 'Lembaga Karya Sosial', 'Komunitas Muda Berkarya',
    //         'Yayasan Cahaya Bangsa', 'Lembaga Peduli Sesama', 'Komunitas Sahabat Insan',
    //         'Yayasan Bina Karya', 'Lembaga Sosial Mandiri Sejahtera', 'Komunitas Pemuda Inspiratif',
    //         'Yayasan Kasih Bangsa', 'Lembaga Kesejahteraan Anak', 'Komunitas Berbagi Harapan',
    //         'Yayasan Lentera Hati', 'Lembaga Sosial Masyarakat', 'Komunitas Tangan Kasih',
    //         'Yayasan Asa Insan', 'Lembaga Peduli Negeri', 'Komunitas Inspirasi Anak',
    //         'Yayasan Bintang Hati', 'Lembaga Kesejahteraan Masyarakat', 'Komunitas Berbagi Inspirasi',
    //     ];
    //     $addresses = [
    //         'Jl. Merdeka No. 123, Jakarta', 'Jl. Sudirman No. 45, Bandung', 'Jl. Diponegoro No. 67, Surabaya',
    //         'Jl. Ahmad Yani No. 10, Medan', 'Jl. Gajah Mada No. 88, Semarang', 'Jl. Pemuda No. 21, Yogyakarta',
    //         'Jl. Pahlawan No. 5, Makassar', 'Jl. Sisingamangaraja No. 9, Palembang', 'Jl. Gatot Subroto No. 33, Denpasar',
    //         'Jl. Asia Afrika No. 77, Bandung', 'Jl. Imam Bonjol No. 12, Jakarta', 'Jl. Dipatiukur No. 14, Bandung',
    //         'Jl. Slamet Riyadi No. 56, Solo', 'Jl. Jenderal Sudirman No. 100, Pekanbaru', 'Jl. Ahmad Yani No. 23, Balikpapan',
    //         'Jl. S. Parman No. 19, Malang', 'Jl. Dr. Sutomo No. 11, Medan', 'Jl. Teuku Umar No. 8, Banda Aceh',
    //         'Jl. Raden Intan No. 17, Lampung', 'Jl. Hasanuddin No. 22, Makassar', 'Jl. Diponegoro No. 30, Surabaya',
    //         'Jl. Pemuda No. 44, Semarang', 'Jl. Gajah Mada No. 55, Pontianak', 'Jl. Ahmad Yani No. 66, Samarinda',
    //         'Jl. Pahlawan No. 77, Malang', 'Jl. Sisingamangaraja No. 88, Medan', 'Jl. Gatot Subroto No. 99, Denpasar',
    //         'Jl. Asia Afrika No. 11, Bandung', 'Jl. Imam Bonjol No. 22, Jakarta', 'Jl. Dipatiukur No. 33, Bandung',
    //         'Jl. Slamet Riyadi No. 44, Solo', 'Jl. Jenderal Sudirman No. 55, Pekanbaru', 'Jl. Ahmad Yani No. 77, Balikpapan',
    //         'Jl. S. Parman No. 88, Malang', 'Jl. Dr. Sutomo No. 99, Medan', 'Jl. Teuku Umar No. 12, Banda Aceh',
    //         'Jl. Raden Intan No. 13, Lampung', 'Jl. Hasanuddin No. 14, Makassar', 'Jl. Diponegoro No. 15, Surabaya',
    //         'Jl. Pemuda No. 16, Semarang', 'Jl. Gajah Mada No. 17, Pontianak', 'Jl. Ahmad Yani No. 18, Samarinda',
    //         'Jl. Pahlawan No. 19, Malang', 'Jl. Sisingamangaraja No. 20, Medan', 'Jl. Gatot Subroto No. 21, Denpasar',
    //         'Jl. Asia Afrika No. 22, Bandung', 'Jl. Imam Bonjol No. 23, Jakarta', 'Jl. Dipatiukur No. 24, Bandung',
    //         'Jl. Slamet Riyadi No. 25, Solo', 'Jl. Jenderal Sudirman No. 26, Pekanbaru', 'Jl. Ahmad Yani No. 27, Balikpapan',
    //     ];
    //     $kriterias = ['Aktif', 'Tidak Aktif'];
    //     for ($i = 1; $i <= 51; $i++) {
    //         $dummyData[] = [
    //         'id' => $i,
    //         'nama' => $names[($i - 1) % count($names)],
    //         'alamat' => $addresses[($i - 1) % count($addresses)],
    //         'npwp' => sprintf('%02d.%03d.%03d.%1d-%03d.%03d', $i, 100 + $i, 200 + $i, $i % 10, 900 - $i, $i * 3),
    //         'nib' => str_pad((string)(900000000 + $i * 12345), 9, '0', STR_PAD_LEFT),
    //         'nama_pic' => 'PIC ' . $i,
    //         'kriteria' => $kriterias[$i % 2],
    //         ];
    //     }

    //     // Simulate pagination
    //     $page = $request->get('page', 1);
    //     $perPage = $request->get('per_page', 10);
    //     $offset = ($page - 1) * $perPage;
    //     $paginatedData = array_slice($dummyData, $offset, $perPage);

    //     return [ 'data' => [
    //         'data' => $paginatedData,
    //         'current_page' => $page,
    //         'per_page' => $perPage,
    //         'total' => count($dummyData),
    //         'last_page' => ceil(count($dummyData) / $perPage),
    //     ]];
    // }

    public function list(Request $request)
    {
        $query = LembagaPenerimaBantuan::query()
            ->select(
                'lembaga_penerima_bantuan_tjsl.id',
                'lembaga_penerima_bantuan_tjsl.nama',
                'lembaga_penerima_bantuan_tjsl.alamat',
                'lembaga_penerima_bantuan_tjsl.npwp',
                'lembaga_penerima_bantuan_tjsl.nib',
                'lembaga_penerima_bantuan_tjsl.nama_pic',
                DB::raw("COALESCE(kriteria.kriteria, '-') as kriteria")
            )
            ->leftJoin('kriteria_lembaga_penyalur_tjsl as kriteria', 'lembaga_penerima_bantuan_tjsl.kriteria_id', '=', 'kriteria.id');

        // Optional: Search filter
        if ($request->has('search') && !empty($request->input("search"))) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('lembaga_penerima_bantuan_tjsl.nama', 'like', "%$search%")
                    ->orWhere('lembaga_penerima_bantuan_tjsl.alamat', 'like', "%$search%")
                    ->orWhere('lembaga_penerima_bantuan_tjsl.npwp', 'like', "%$search%")
                    ->orWhere('lembaga_penerima_bantuan_tjsl.nib', 'like', "%$search%")
                    ->orWhere('lembaga_penerima_bantuan_tjsl.nama_pic', 'like', "%$search%")
                    ->orWhere('kriteria.kriteria', 'like', "%$search%");
            });
        }

        // Optional: Sort
        if ($request->has('sortColumn') && $request->has('sortOrder')) {
            $query->orderBy($request->input('sortColumn'), $request->input('sortOrder'));
        } else {
            $query->orderBy('lembaga_penerima_bantuan_tjsl.updated_at', 'desc');
        }

        return [
            'data' => $query->paginate($request->get('per_page', 10))
        ];
    }

    public function create()
    {
        // Get wilayah from wilayah_tjsl
        $wilayahList = Wilayah::select('nama')->distinct()->pluck('nama')->toArray();

        // Define your mapping
        $regionMap = [
            'Sumatra' => 'Sumatera',
            'Jawa dan Bali' => 'Jawa',
            'Jabodetabek' => 'Jabodetabek',
            'Indonesia Tengah & Timur' => 'Indonesia Tengah dan Timur',
        ];

        // Map wilayah to region values used in locations
        $mappedWilayah = [];
        foreach ($wilayahList as $wilayah) {
            if (isset($regionMap[$wilayah])) {
                $mappedWilayah[] = [
                    'wilayah' => $wilayah,
                    'region' => $regionMap[$wilayah],
                ];
            }
        }

        $locations = Location::select('province', 'city', 'region', 'postal_code')->get();

        return Inertia::render('TJSL/MasterData/LembagaPenerimaBantuan/Create', [
            'listWilayah' => $mappedWilayah, // send as array of ['wilayah' => ..., 'region' => ...]
            'locations' => $locations,
        ]);
    }


    public function getDataProposal(Request $request)
    {
        $proposal_id = $request->input("proposal_id");
        $proposal = Proposal::find($proposal_id);
        $stakeholder = $proposal->stakeholder;
        $proposalLembagaPenyalur = $proposal->proposalLembagaPenyalur;

        return response()->json([
            "stakeholder" => $stakeholder,
            "proposalLembagaPenyalur" => $proposalLembagaPenyalur,
        ]);
    }

    public function store(Request $request)
    {
        $formData   = $request->input('form');
        $fileData   = $request->file('form');
        $status     = $request->input("status");
        $curUser    = Auth::user();

        if (!empty($fileData)):

            foreach ($fileData["dokumen"] as $key => $value) :
                $fileNames[] = $value->getClientOriginalName();
                $path = $value->storeAs('tjsl/uploads/lembaga_penerima_bantuan', $value->getClientOriginalName(), 'public'); // Store in the public/uploads directory
            endforeach;

        endif;

        $status_tjsl = DB::table('status_tjsl')->where('status', $status)->first();
        if ($status_tjsl) {
            $status_id = $status_tjsl->id;
        } else {
            // Handle the case where the status is not found
            return redirect()->route("tjsl.lembaga-penerima-bantuan.index")->with('error', 'Status not found!');
        }

        $wilayah_tjsl = DB::table('wilayah_tjsl')->where('nama', $formData['wilayah'])->first();
        if ($wilayah_tjsl) {
            $wilayah_id = $wilayah_tjsl->id;
        } else {
            // Handle the case where the wilayah is not found
            return redirect()->route("tjsl.lembaga-penerima-bantuan.index")->with('error', 'Wilayah not found!');
        }

        if(isset($formData['postal_code']) && $formData['postal_code']){
            $location = Location::where('postal_code', $formData['postal_code'])->first();
        } else {
            $location = Location::where('city', $formData['kota_kabupaten'])
                ->where('province', $formData['provinsi'])
                ->when(isset($formData['wilayah_region']), function ($query) use ($formData) {
                    return $query->where('region', $formData['wilayah_region']);
                })
                ->first();
        }

        if ($location) {
            $location_id = $location->id;
        } else {
            // Handle the case where the location is not found
            return redirect()->route("tjsl.lembaga-penerima-bantuan.index")->with('error', 'Location not found!');
        }

        $save_data = [
            'wilayah_id'            => $wilayah_id,
            'status_id'             => $status_id,
            'nama'                  => $formData['nama_lembaga_penerima_bantuan'],
            'alamat'                => $formData['alamat_lembaga_penerima_bantuan'],
            'deskripsi'             => $formData['deskripsi_lembaga_penerima_bantuan'],
            'npwp'                  => $formData['npwp_lembaga_penerima_bantuan'],
            'nib'                   => $formData['nib_lembaga_penerima_bantuan'],
            'nama_pic'              => $formData['nama_pic'],
            'nomor_kontak_pic'      => $formData['nomor_kontak_pic'],
            'email'                 => $formData['email'],
            'nama_bank'             => $formData['nama_bank'],
            'nama_akun_rekening'    => $formData['nama_akun_rekening_lembaga'],
            'nomor_rekening'        => $formData['nomor_rekening_lembaga'],
            'provinsi'              => $formData['provinsi'],
            'kabupaten_kota'        => $formData['kota_kabupaten'],
            'dokument'              => json_encode($fileNames),
            'latitude'              => $formData['lat'],
            'longitude'             => $formData['lng'],
            'locations_id'          => $location_id,
            'created_by'            => $curUser->id,
            'updated_by'            => $curUser->id,
            'created_at'            => Carbon::now(),
            'updated_at'            => Carbon::now(),
        ];

        DB::beginTransaction();

        try {
            // Save data
            $create = LembagaPenerimaBantuan::create($save_data);

            // Save Log
            $saveLog = $this->saveLog('lembaga_penerima_bantuan_tjsl', $create->id, "create new record status : " . $status, $curUser->id);


            DB::commit();

            return redirect()->route("tjsl.lembaga-penerima-bantuan.index")->with('success', 'Data saved successfully!!');
        } catch (\Throwable $th) {
            DB::rollBack();

            Log::error('Error create Lembaga Penerima Bantuan: ' . $th->getMessage());

            return redirect()->route("tjsl.lembaga-penerima-bantuan.index")->with('error', 'Something went wrong!');
        }
    }

    public function edit($id)
    {
        $details = LembagaPenerimaBantuan::query()
            ->select(
                'lembaga_penerima_bantuan_tjsl.id',
                'lembaga_penerima_bantuan_tjsl.nama',
                'lembaga_penerima_bantuan_tjsl.alamat',
                'lembaga_penerima_bantuan_tjsl.deskripsi',
                'lembaga_penerima_bantuan_tjsl.npwp',
                'lembaga_penerima_bantuan_tjsl.nib',
                'lembaga_penerima_bantuan_tjsl.nama_pic',
                'lembaga_penerima_bantuan_tjsl.nomor_kontak_pic',
                'lembaga_penerima_bantuan_tjsl.email',
                'lembaga_penerima_bantuan_tjsl.nama_bank',
                'lembaga_penerima_bantuan_tjsl.nama_akun_rekening',
                'lembaga_penerima_bantuan_tjsl.nomor_rekening',
                'lembaga_penerima_bantuan_tjsl.latitude',
                'lembaga_penerima_bantuan_tjsl.longitude',
                'wilayah_tjsl.nama as wilayah',
                'locations.province as provinsi',
                'locations.city as kota_kabupaten',
                'lembaga_penerima_bantuan_tjsl.dokument',
            )
            ->leftJoin('wilayah_tjsl', 'lembaga_penerima_bantuan_tjsl.wilayah_id', '=', 'wilayah_tjsl.id')
            ->leftJoin('locations', 'lembaga_penerima_bantuan_tjsl.locations_id', '=', 'locations.id')
            ->where("lembaga_penerima_bantuan_tjsl.id", $id)
            ->first();

        if (empty($details)) :
            return redirect()->route("tjsl.lembaga_penerima_bantuan.index");
        endif;
        // Get wilayah from wilayah_tjsl
        $wilayahList = Wilayah::select('nama')->distinct()->pluck('nama')->toArray();

        // Define your mapping
        $regionMap = [
            'Sumatra' => 'Sumatera',
            'Jawa dan Bali' => 'Jawa',
            'Jabodetabek' => 'Jabodetabek',
            'Indonesia Tengah & Timur' => 'Indonesia Tengah dan Timur',
        ];

        // Map wilayah to region values used in locations
        $mappedWilayah = [];
        foreach ($wilayahList as $wilayah) {
            if (isset($regionMap[$wilayah])) {
                $mappedWilayah[] = [
                    'wilayah' => $wilayah,
                    'region' => $regionMap[$wilayah],
                ];
            }
        }

        $locations = Location::select('province', 'city', 'region', 'postal_code')->get();

        return Inertia::render('TJSL/MasterData/LembagaPenerimaBantuan/Edit', [
            'listWilayah' => $mappedWilayah, // send as array of ['wilayah' => ..., 'region' => ...]
            'locations' => $locations,
            'details' => $details,
        ]);
    }

    public function update(Request $request)
    {
        $formData   = $request->input('form');
        $fileData   = $request->file('form');
        $status     = $request->input("status");
        $id         = (int)$request->input("id");
        $curUser    = Auth::user();
        $fileNames  = [];

        if (!empty($fileData)):

            foreach ($fileData["dokumen"] as $key => $value) :
                $fileNames[] = $value->getClientOriginalName();
                $path = $value->storeAs('tjsl/uploads/lembaga_penerima_bantuan', $value->getClientOriginalName(), 'public'); // Store in the public/uploads directory
            endforeach;

        endif;

        $status_tjsl = DB::table('status_tjsl')->where('status', $status)->first();
        if ($status_tjsl) {
            $status_id = $status_tjsl->id;
        } else {
            // Handle the case where the status is not found
            return redirect()->route("tjsl.lembaga-penerima-bantuan.index")->with('error', 'Status not found!');
        }

        $wilayah_tjsl = DB::table('wilayah_tjsl')->where('nama', $formData['wilayah'])->first();
        if ($wilayah_tjsl) {
            $wilayah_id = $wilayah_tjsl->id;
        } else {
            // Handle the case where the wilayah is not found
            return redirect()->route("tjsl.lembaga-penerima-bantuan.index")->with('error', 'Wilayah not found!');
        }

        if(isset($formData['postal_code']) && $formData['postal_code']){
            $location = Location::where('postal_code', $formData['postal_code'])->first();
        } else {
            $location = Location::where('city', $formData['kota_kabupaten'])
                ->where('province', $formData['provinsi'])
                ->when(isset($formData['wilayah_region']), function ($query) use ($formData) {
                    return $query->where('region', $formData['wilayah_region']);
                })
                ->first();
        }

        if ($location) {
            $location_id = $location->id;
        } else {
            // Handle the case where the location is not found
            return redirect()->route("tjsl.lembaga-penerima-bantuan.index")->with('error', 'Location not found!');
        }

        $save_data = [
            'wilayah_id'            => $wilayah_id,
            'status_id'             => $status_id,
            'nama'                  => $formData['nama_lembaga_penerima_bantuan'],
            'alamat'                => $formData['alamat_lembaga_penerima_bantuan'],
            'deskripsi'             => $formData['deskripsi_lembaga_penerima_bantuan'],
            'npwp'                  => $formData['npwp_lembaga_penerima_bantuan'],
            'nib'                   => $formData['nib_lembaga_penerima_bantuan'],
            'nama_pic'              => $formData['nama_pic'],
            'nomor_kontak_pic'      => $formData['nomor_kontak_pic'],
            'email'                 => $formData['email'],
            'nama_bank'             => $formData['nama_bank'],
            'nama_akun_rekening'    => $formData['nama_akun_rekening_lembaga'],
            'nomor_rekening'        => $formData['nomor_rekening_lembaga'],
            'provinsi'              => $formData['provinsi'],
            'kabupaten_kota'        => $formData['kota_kabupaten'],
            'dokument'              => json_encode($fileNames),
            'latitude'              => $formData['lat'],
            'longitude'             => $formData['lng'],
            'locations_id'          => $location_id,
            'updated_by'            => $curUser->id,
            'updated_at'            => Carbon::now(),
        ];

        DB::beginTransaction();

        try {
            // Save data
            $edit = LembagaPenerimaBantuan::where('id', $id)->update($save_data);

            // Save Log
            $saveLog = $this->saveLog('lembaga_penerima_bantuan_tjsl', $id, "update record status : " . $status, $curUser->id);


            DB::commit();

            return redirect()->route("tjsl.lembaga-penerima-bantuan.index")->with('success', 'Data saved successfully!!');
        } catch (\Throwable $th) {
            DB::rollBack();

            Log::error('Error edit Lembaga Penerima Bantuan: ' . $th->getMessage());

            return redirect()->route("tjsl.lembaga-penerima-bantuan.index")->with('error', 'Something went wrong!');
        }
    }

    public function detail($id)
    {
        if (empty($id)) :
            return redirect()->route("tjsl.lembaga-penerima_bantuan.index");
        endif;

        // Get Detail Penyalur
        // $details = ProposalLembagaPenyalur::with('masterLembagaPenyalur', 'proposal')->where("id", $id)->first();
         $details = LembagaPenerimaBantuan::query()
            ->select(
                'lembaga_penerima_bantuan_tjsl.id',
                'lembaga_penerima_bantuan_tjsl.nama',
                'lembaga_penerima_bantuan_tjsl.alamat',
                'lembaga_penerima_bantuan_tjsl.deskripsi',
                'lembaga_penerima_bantuan_tjsl.npwp',
                'lembaga_penerima_bantuan_tjsl.nib',
                'lembaga_penerima_bantuan_tjsl.nama_pic',
                'lembaga_penerima_bantuan_tjsl.nomor_kontak_pic',
                'lembaga_penerima_bantuan_tjsl.email',
                'lembaga_penerima_bantuan_tjsl.nama_bank',
                'lembaga_penerima_bantuan_tjsl.nama_akun_rekening',
                'lembaga_penerima_bantuan_tjsl.nomor_rekening',
                'lembaga_penerima_bantuan_tjsl.latitude',
                'lembaga_penerima_bantuan_tjsl.longitude',
                'wilayah_tjsl.nama as wilayah',
                'locations.province as provinsi',
                'locations.city as kota_kabupaten',
                'lembaga_penerima_bantuan_tjsl.dokument',
                DB::raw("COALESCE(kriteria.kriteria, '-') as kriteria")
            )
            ->leftJoin('wilayah_tjsl', 'lembaga_penerima_bantuan_tjsl.wilayah_id', '=', 'wilayah_tjsl.id')
            ->leftJoin('locations', 'lembaga_penerima_bantuan_tjsl.locations_id', '=', 'locations.id')
            ->leftJoin('kriteria_lembaga_penyalur_tjsl as kriteria', 'lembaga_penerima_bantuan_tjsl.kriteria_id', '=', 'kriteria.id')
            ->where("lembaga_penerima_bantuan_tjsl.id", $id)
            ->first();

        $statuses = KriteriaLembagaPenyalur::get(['id as value', 'kriteria as label'])->toArray();

        if (empty($details)) :
            return redirect()->route("tjsl.lembaga-penerima_bantuan.index");
        endif;

        // Create logs
        $this->auditCustomLog(LembagaPenerimaBantuan::class, "Open Detail Tab", $id);

        return Inertia::render("TJSL/MasterData/LembagaPenerimaBantuan/Detail", [
            "details" => $details,
            "statuses" => $statuses
        ]);
    }

    public function refreshDetail($id)
    {
        if (empty($id)) :
            return redirect()->route("tjsl.lembaga-penerima_bantuan.index");
        endif;

        // Get Detail Penyalur
        // $details = ProposalLembagaPenyalur::with('masterLembagaPenyalur', 'proposal')->where("id", $id)->first();
         $details = LembagaPenerimaBantuan::query()
            ->select(
                'lembaga_penerima_bantuan_tjsl.id',
                'lembaga_penerima_bantuan_tjsl.nama',
                'lembaga_penerima_bantuan_tjsl.alamat',
                'lembaga_penerima_bantuan_tjsl.deskripsi',
                'lembaga_penerima_bantuan_tjsl.npwp',
                'lembaga_penerima_bantuan_tjsl.nib',
                'lembaga_penerima_bantuan_tjsl.nama_pic',
                'lembaga_penerima_bantuan_tjsl.nomor_kontak_pic',
                'lembaga_penerima_bantuan_tjsl.email',
                'lembaga_penerima_bantuan_tjsl.nama_bank',
                'lembaga_penerima_bantuan_tjsl.nama_akun_rekening',
                'lembaga_penerima_bantuan_tjsl.nomor_rekening',
                'lembaga_penerima_bantuan_tjsl.latitude',
                'lembaga_penerima_bantuan_tjsl.longitude',
                'wilayah_tjsl.nama as wilayah',
                'locations.province as provinsi',
                'locations.city as kota_kabupaten',
                'lembaga_penerima_bantuan_tjsl.dokument',
                DB::raw("COALESCE(kriteria.kriteria, '-') as kriteria")
            )
            ->leftJoin('wilayah_tjsl', 'lembaga_penerima_bantuan_tjsl.wilayah_id', '=', 'wilayah_tjsl.id')
            ->leftJoin('locations', 'lembaga_penerima_bantuan_tjsl.locations_id', '=', 'locations.id')
            ->leftJoin('kriteria_lembaga_penyalur_tjsl as kriteria', 'lembaga_penerima_bantuan_tjsl.kriteria_id', '=', 'kriteria.id')
            ->where("lembaga_penerima_bantuan_tjsl.id", $id)
            ->first();

        $statuses = KriteriaLembagaPenyalur::get(['id as value', 'kriteria as label'])->toArray();

        if (empty($details)) :
            return redirect()->route("tjsl.lembaga-penerima_bantuan.index");
        endif;

        // Create logs
        $this->auditCustomLog(LembagaPenerimaBantuan::class, "Open Detail Tab", $id);

        return [
            "details" => $details,
            "statuses" => $statuses
        ];
    }

    public function getHistoryLogs($id)
    {
        $query = LogHistoryTjsl::where('ids_primary_module', $id)->where("modules", "lembaga_penerima_bantuan_tjsl")->orderBy("created_at", "DESC")->get();

        return [
            'data' => $query
        ];
    }

    public function lookupLocationByPostalCode(Request $request)
    {
        $postalCode = $request->input('postal_code');

        if (!$postalCode) {
             return response()->json(['error' => 'postal code required'], 404);

        }

        $location = Location::where('postal_code', $postalCode)->first();
        // Add regionMap for mapping region <-> wilayah
        $regionMap = [
            'Sumatra' => 'Sumatera',
            'Jawa dan Bali' => 'Jawa',
            'Jabodetabek' => 'Jabodetabek',
            'Indonesia Tengah & Timur' => 'Indonesia Tengah dan Timur',
        ];

        $wilayah = null;
        if ($location && $location->region) {
            // Reverse map: region => wilayah
            $reverseRegionMap = array_flip($regionMap);
            $wilayahRecord = DB::table('wilayah_tjsl')->where('nama', $reverseRegionMap[$location->region] ?? $location->region)->first();
            if ($wilayahRecord) {
            $wilayah = $wilayahRecord->nama;
            } else {
            $wilayah = $location->region;
            }
        }

        if (!$location) {
            return response()->json(['error' => 'Location not found'], 404);
        }

        return response()->json([
            'province' => $location->province ?? '',
            'city' => $location->city ?? '',
            'wilayah' => $wilayah ?? '',
            // Add other fields if needed
        ]);
    }

    public function getProvinces(Request $request)
    {
        $region = $request->input('region');
        $provinces = Location::where('region', $region)
            ->select('province')
            ->distinct()
            ->orderBy('province')
            ->pluck('province');
        return response()->json($provinces);
    }

    public function getCities(Request $request)
    {
        $region = $request->input('region');
        $province = $request->input('province');
        $cities = Location::where('region', $region)
            ->where('province', $province)
            ->select('city')
            ->distinct()
            ->orderBy('city')
            ->pluck('city');
        return response()->json($cities);
    }

    public function uploadDokumen($id, Request $request)
    {
        $files = $request->file('files');
        $paths = [];

        try {
            $fileNames = [];
            if (!empty($files)) {
                foreach (is_array($files) ? $files : [$files] as $file) {
                    $fileNames[] = $file->getClientOriginalName();
                    $paths[] = $file->storeAs('tjsl/uploads/lembaga_penerima_bantuan', $file->getClientOriginalName(), 'public');
                }
            }

            // Update dokument field in lembaga_penerima_bantuan_tjsl
            $lembaga = LembagaPenerimaBantuan::find($id);
            if ($lembaga) {
                $lembaga->dokument = json_encode($fileNames);
                $lembaga->save();
            }

            return response()->json([
                'success' => true,
                'message' => 'File(s) uploaded and dokument updated successfully',
                'paths' => $paths,
            ]);
        } catch (\Throwable $th) {
            Log::error('Error uploading dokument: ' . $th->getMessage());
            return response()->json([
                'success' => false,
                'message' => 'Failed to upload file(s) or update dokument',
                'error' => $th->getMessage(),
            ], 500);
        }
    }

    public function download($id)
    {

        // Find data
        $search = LembagaPenerimaBantuan::find($id);
        $fileNotExist = [];

        if (empty($search)) return redirect()->route("tjsl.lembaga-penerima-bantuan.index")->with('error', 'Data not found!');

        // Check if file exist
        $dokument = (empty($search->dokument)) ? [] : json_decode($search->dokument);
        $files = array_unique(array_merge($dokument));

        if (empty($files)) return redirect()->route("tjsl.lembaga-penerima-bantuan.index")->with('error', 'No file can be downloaded!');

        foreach ($files as $key => $file) :

            $fullPath = public_path('storage/tjsl/uploads/lembaga_penerima_bantuan/' . $file);

            if (!File::exists($fullPath)) :
                $fileNotExist[] = $file;
            endif;

        endforeach;

        if (count($fileNotExist) === count($files)) return redirect()->route("tjsl.lembaga-penerima-bantuan.index")->with('error', 'No file can be downloaded!');

        // Create a new zip file
        $zip = new ZipArchive();
        $zipFileName = 'lembaga-penerima-bantuan' . $search->nama . '.zip';
        $zipFilePath = storage_path('app/public/' . $zipFileName);

        if ($zip->open($zipFilePath, ZipArchive::CREATE) !== TRUE) {
            return redirect()->route("tjsl.lembaga-penerima-bantuan.index")->with('error', 'Failed to create zip file!');
        }

        // Add files to the zip archive
        foreach ($files as $file) {
            // Get the full path to the file in public/storage/uploads
            $fullPath = public_path('storage/tjsl/uploads/lembaga_penerima_bantuan/' . $file);

            // Add file to the zip with its base name (without the full path)
            $zip->addFile($fullPath, basename($fullPath));
        }

        // Close the zip file
        $zip->close();

        $saveLog = $this->saveLog('lembaga_penerima_bantuan_tjsl', $id, "downloaded file : " . $file, 1);

        // Return the zip file as a download response
        return response()->download($zipFilePath)->deleteFileAfterSend(true);
    }

    // Add this function to check NPWP uniqueness
    public function checkNpwp(Request $request)
    {
        $npwp = $request->input('npwp');
        $id = $request->input('id'); // Optional, for edit mode

        $query = LembagaPenerimaBantuan::where('npwp', $npwp);
        if ($id) {
            $query->where('id', '!=', $id);
        }
        $exists = $query->exists();

        return response()->json(['unique' => !$exists]);
    }

    // Add this function to check NIB uniqueness
    public function checkNib(Request $request)
    {
        $nib = $request->input('nib');
        $id = $request->input('id'); // Optional, for edit mode

        $query = LembagaPenerimaBantuan::where('nib', $nib);
        if ($id) {
            $query->where('id', '!=', $id);
        }
        $exists = $query->exists();

        return response()->json(['unique' => !$exists]);
    }

    public function updateStatus(Request $request, $id)
    {
        try {
            $kriteria_id = $request->input('status');
            $user = Auth::user();

            $lembaga = LembagaPenerimaBantuan::find($id);
            $kriteria = KriteriaLembagaPenyalur::find($kriteria_id);
            if (!$lembaga) {
                return response()->json(['success' => false, 'message' => 'Data not found!'], 404);
            }

            $lembaga->kriteria_id = $kriteria_id;
            $lembaga->updated_by = $user ? $user->id : null;
            $lembaga->updated_at = Carbon::now();
            $lembaga->save();

            $this->saveLog('lembaga_penerima_bantuan_tjsl', $id, "update status to: " . ($kriteria ? $kriteria->kriteria : $kriteria_id), $user ? $user->id : null);

            return response()->json(['success' => true, 'message' => 'Kriteria updated successfully.']);
        } catch (\Throwable $th) {
            Log::error('Error updating status: ' . $th->getMessage());
            return response()->json(['success' => false, 'message' => 'Failed to update kriteria.', 'error' => $th->getMessage()], 500);
        }
    }
}
