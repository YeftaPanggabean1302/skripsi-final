<?php

namespace App\Http\Controllers\PUMK\RekapPenyaluran;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Log;
use App\Domain\PUMK\MasterData\Traits\LogHistoryTraits;
use App\Domain\PUMK\MasterData\Traits\NumbersFormat;
use App\Domain\PUMK\MasterData\Models\KartuAngsuran;
use App\Domain\PUMK\MasterData\Models\KartuAngsuranDetail;
use App\Domain\PUMK\MasterData\Models\KartuAngsuranJadwal;
use Inertia\Inertia;

class IndexController extends Controller
{
    
    public function index() {

        return Inertia::render('PUMK/RekapPenyaluran/Index');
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
// dd($data);
        return response()->json([
            'data' => $data
        ]);
    }
}
