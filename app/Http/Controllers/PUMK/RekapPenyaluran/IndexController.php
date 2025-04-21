<?php

namespace App\Http\Controllers\PUMK\RekapPenyaluran;

use App\Domain\PUMK\KalkulatorEkonomi\KalkulatorModel;
use App\Domain\PUMK\LembagaPenyalur\Models\LembagaPenyalurDetailsModels;
use App\Domain\PUMK\LembagaPenyalur\Models\LembagaPenyalurModels;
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
use App\Domain\PUMK\RekapPenyaluran\Models\RekapPenyaluranModels;
use Barryvdh\DomPDF\Facade\Pdf;
use Barryvdh\Snappy\Facades\SnappyPdf;
use Carbon\Carbon;
use Dompdf\Options;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Spatie\Browsershot\Browsershot;
use Knp\Snappy\Pdf as KnpPdf;
use Mpdf\Mpdf;

class IndexController extends Controller
{
    use LogHistoryTraits;

    public function index()
    {

        return Inertia::render('PUMK/RekapPenyaluran/Index');
    }

    public function list(Request $request)
    {
        $query = LembagaPenyalurDetailsModels::query()
            ->leftJoin('lembaga_penyaluran_pumk', function ($join) {
                $join->on('lembaga_penyaluran_pumk.id', '=', 'lembaga_penyaluran_details_pumk.lembaga_penyaluran_pumk_id')
                    ->whereNull('lembaga_penyaluran_details_pumk.deleted_at'); // Ensure soft-deleted rows in details are excluded
            })
            ->leftJoin('kartu_angsuran_pumk', function ($join) {
                $join->on('kartu_angsuran_pumk.id_lembaga_penyaluran_details_pumk', '=', 'lembaga_penyaluran_details_pumk.id')
                    ->whereNull('lembaga_penyaluran_details_pumk.deleted_at')
                    ->whereNull('kartu_angsuran_pumk.deleted_at');
            })
            ->leftJoin('rekap_penyaluran_pumk', function ($join) {
                $join->on('rekap_penyaluran_pumk.id_lembaga_penyaluran_details_pumk', '=', 'lembaga_penyaluran_details_pumk.id')
                    ->whereNull('lembaga_penyaluran_details_pumk.deleted_at')
                    ->whereNull('rekap_penyaluran_pumk.deleted_at');
            })
            ->whereNull('lembaga_penyaluran_pumk.deleted_at') // Ensure soft-deleted rows in lembaga_penyaluran_pumk are excluded
            ->select(
                'lembaga_penyaluran_details_pumk.id',
                'lembaga_penyaluran_pumk.nama_lembaga_penyalur',
                'lembaga_penyaluran_details_pumk.tahun_penyaluran',
                'lembaga_penyaluran_details_pumk.jumlah_anggaran_pumk',
                'kartu_angsuran_pumk.jangka_waktu_pembayaran',
                'rekap_penyaluran_pumk.status_terkini',
            );

        // Filter by search term if provided
        if ($request->has('search')) {
            $searchTerm = $request->input('search');

            // Filter by text fields directly
            $query->where(function ($q) use ($searchTerm) {
                $q->where('lembaga_penyaluran_pumk.nama_lembaga_penyalur', 'like', '%' . $searchTerm . '%')
                    ->orWhere('lembaga_penyaluran_details_pumk.tahun_penyaluran', 'like', '%' . $searchTerm . '%')
                    ->orWhere('lembaga_penyaluran_details_pumk.jumlah_anggaran_pumk', 'like', '%' . $searchTerm . '%')
                    ->orWhere('kartu_angsuran_pumk.jangka_waktu_pembayaran', 'like', '%' . $searchTerm . '%')
                    ->orWhere('rekap_penyaluran_pumk.status_terkini', 'like', '%' . $searchTerm . '%');
            });
        }

        if ($request->has('year') && !empty($request->input('year'))) {
            $query->where('lembaga_penyaluran_details_pumk.tahun_penyaluran', $request->input('year'));
        }

        if ($request->has('lembaga') && !empty($request->input('lembaga'))) {
            $query->where('lembaga_penyaluran_details_pumk.lembaga_penyaluran_pumk_id', $request->input('lembaga'));
        }

        if ($request->has('status_terkini') && !empty($request->input('status_terkini'))) {
            $query->where('rekap_penyaluran_pumk.status_terkini', 'like', '%' . $request->input('status_terkini') . '%');
        }

        // Sort by request if exist
        if($request->has('sortColumn') && !empty($request->input('sortColumn'))) :
            $query->orderBy($request->input('sortColumn'), $request->input("sortOrder"));
        else :
            $query->orderBy("lembaga_penyaluran_details_pumk.tahun_penyaluran", "DESC")
            ->orderBy("lembaga_penyaluran_pumk.id", "DESC");
        endif;

        $perPage = $request->get('per_page', 10);
        $page = $request->get('page', 1);
        $data = $query->paginate($perPage);
            // ->through(function ($item, $key) use ($perPage, $page) {
            //     $item->no = ($page - 1) * $perPage + $key + 1; // Calculate the incrementing number
            //     return $item;
            // });

        return [
            'data' => $data
        ];
    }

    public function detail($id)
    {
        $lembagaPenyalurDetail = LembagaPenyalurDetailsModels::with('lembaga_penyaluran')->where("lembaga_penyaluran_details_pumk.id", $id)->first();

        if (empty($lembagaPenyalurDetail)):
            return redirect()->route("rekap.index")->with('error', "Rekap Lembaga Penyalur Detail Not Exist!");
        endif;

        $progressDokumentasiPenyaluran = $lembagaPenyalurDetail->getProgressDokumentasiPenyaluran();
        $detailLembagaPenyalur = $lembagaPenyalurDetail->getDetailLembagaPenyalur();
        $perhitunganAngsuran = $lembagaPenyalurDetail->getPerhitunganAngsuran();
        $covenant = $lembagaPenyalurDetail->getDetailCovenant();

        return Inertia::render("PUMK/RekapPenyaluran/Detail", [
            'idLembagaPenyalurDetail' => $id,
            'idLembagaPenyalur' => $lembagaPenyalurDetail->lembaga_penyaluran?->id ?? 0,
            'idKartuAngsuran' => $lembagaPenyalurDetail->kartu_angsuran?->id ?? 0,
            'namaLembagaPenyalur' => $lembagaPenyalurDetail->lembaga_penyaluran->nama_lembaga_penyalur,
            'tahunPenyaluran' => $lembagaPenyalurDetail->tahun_penyaluran,
            'progressDokumentasiPenyaluran' => $progressDokumentasiPenyaluran,
            'detailLembagaPenyalur' => $detailLembagaPenyalur,
            'perhitunganAngsuran' => $perhitunganAngsuran,
            'covenant' => $covenant,
        ]);
    }

    public function getDetailDokumenPenyaluran(Request $request)
    {
        $id = $request->get('id');
        $type = $request->get('type');
        $lembagaPenyalurDetail = LembagaPenyalurDetailsModels::find($id);
        $detailDokumenPenyaluran = $lembagaPenyalurDetail->getDetailDokumenPenyaluran($type);

        return response()->json($detailDokumenPenyaluran);
    }

    public function downloadPDF(Request $request)
    {
        $id = $request->get('id');
        $lembagaPenyalurDetail = LembagaPenyalurDetailsModels::with('lembaga_penyaluran')->where("lembaga_penyaluran_details_pumk.id", $id)->first();
        $progressDokumentasiPenyaluran = $lembagaPenyalurDetail->getProgressDokumentasiPenyaluran();
        $detailLembagaPenyalur = $lembagaPenyalurDetail->getDetailLembagaPenyalur();
        $perhitunganAngsuran = $lembagaPenyalurDetail->getPerhitunganAngsuran();

        $pdf = Pdf::loadView('pdf.download-rekap-penyaluran', compact('lembagaPenyalurDetail', 'progressDokumentasiPenyaluran', 'detailLembagaPenyalur', 'perhitunganAngsuran'))
            ->setOption([
                'isHtml5ParserEnabled' => true,
                'isRemoteEnabled' => true,
                'page-size' => 'A4',
                'lowquality' => true,
                'zoom' => '1.3',
                'enable-local-file-access' => true,
            ])
            ->setPaper('A4', 'portrait');

        return $pdf->stream('export.pdf');
    }

    public function pdf_preview($id)
    {
        $curUser    = Auth::user();
        $lembagaPenyalurDetail = LembagaPenyalurDetailsModels::with('lembaga_penyaluran')->where("lembaga_penyaluran_details_pumk.id", $id)->first();
        $progressDokumentasiPenyaluran = $lembagaPenyalurDetail->getProgressDokumentasiPenyaluran();
        $detailLembagaPenyalur = $lembagaPenyalurDetail->getDetailLembagaPenyalur();
        $perhitunganAngsuran = $lembagaPenyalurDetail->getPerhitunganAngsuran();
        $covenant = $lembagaPenyalurDetail->getDetailCovenant();

        $this->auditCustomLog(RekapPenyaluranModels::class, "Download PDF", $id);

        return view('pdf.download-rekap-penyaluran', compact('lembagaPenyalurDetail', 'progressDokumentasiPenyaluran', 'detailLembagaPenyalur', 'perhitunganAngsuran', 'covenant'));
    }

    public function generateChartImage(Request $request)
    {
        $imageData = $request->input('image');

        // Decode the base64 image data
        $image = base64_decode($imageData);

        // Save the image temporarily
        // $imagePath = public_path('images/pdf/chart.png');
        // file_put_contents($imagePath, $image);
        $imagePath = 'images/pdf/chart.png';

        // Store the image using Storage facade
        Storage::disk('public')->put($imagePath, $image);

        return response()->json('sukses');

        // Generate PDF
        // $pdf = PDF::loadView('pdf.chart', ['imagePath' => $imagePath]);
        // return $pdf->download('chart.pdf');
    }
}
