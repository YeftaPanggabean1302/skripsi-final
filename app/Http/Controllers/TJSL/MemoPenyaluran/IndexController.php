<?php

namespace App\Http\Controllers\TJSL\MemoPenyaluran;

use App\Domain\TJSL\LogHistory\Traits\LogHistoryTjslTraits;
use App\Domain\TJSL\LogHistory\Models\LogHistoryTjsl;
use App\Domain\TJSL\MasterData\Models\AnggaranDetailTjsl;
use App\Domain\TJSL\MasterData\Models\AnggaranTjsl;
use App\Domain\TJSL\MasterData\Models\MemoPayung;
use App\Domain\TJSL\MasterData\Models\MemoPenyaluran;
use App\Domain\TJSL\MasterData\Models\AssessmentTJSL;
use App\Domain\TJSL\MasterData\Models\StatusTJSL;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\File;
use ZipArchive;
use Inertia\Inertia;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;
use Carbon\Carbon;

class IndexController extends Controller
{
    use LogHistoryTjslTraits;
    public function index()
    {
        return Inertia::render('TJSL/MasterData/MemoPenyaluran/Index');
    }

    public function indexViewOnly()
    {
        return Inertia::render('TJSL/MasterData/MemoPenyaluran/ViewOnly/Index');
    }

    public function list(Request $request)
    {
        $query = MemoPenyaluran::query()
            ->select([
                'memo_penyaluran_tjsl.id',
                'memo_penyaluran_tjsl.penyaluran_ke',
                'memo_penyaluran_tjsl.nomor_penyaluran',
                'memo_penyaluran_tjsl.tanggal',
                'memo_payung_tjsl.tahun',
                'memo_payung_tjsl.nomor_memo',
                'status_tjsl.status',
                DB::raw('(SELECT SUM(jumlah_bantuan_disetujui) FROM assessment_tjsl WHERE assessment_tjsl.memo_penyaluran_ke = memo_penyaluran_tjsl.penyaluran_ke) as jumlah_anggaran_total'),
            ])
            ->leftJoin('memo_payung_tjsl', 'memo_penyaluran_tjsl.memo_payung_id', '=', 'memo_payung_tjsl.id')
            ->leftJoin('status_tjsl', 'memo_penyaluran_tjsl.status_id', '=', 'status_tjsl.id');


        // Filter by search term if provided
        if ($request->has('search') && !empty($request->input("search"))) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('memo_penyaluran_tjsl.penyaluran_ke', 'like', '%' . $search . '%')
                    ->orWhere('memo_payung_tjsl.nomor_memo', 'like', '%' . $search . '%')
                    ->orWhere('memo_penyaluran_tjsl.nomor_penyaluran', 'like', '%' . $search . '%')
                    ->orWhere('memo_payung_tjsl.tahun', 'like', '%' . $search . '%')
                    ->orWhere(DB::raw("FORMAT(memo_penyaluran_tjsl.tanggal, 'dd/MM/yyyy')"), 'like', "%$search%")
                    ->orWhereRaw('(SELECT SUM(jumlah_bantuan_disetujui) FROM assessment_tjsl WHERE assessment_tjsl.memo_penyaluran_ke = memo_penyaluran_tjsl.penyaluran_ke) like ?', ['%' . $search . '%']);
            });
        }
        // Filter by year if provided
        if ($request->has('year') && !empty($request->input('year'))) {
            $query->where('memo_payung_tjsl.tahun', $request->input('year'));
        }
        if ($request->has('status') && !empty($request->input('status'))) {
            $query->where('status_tjsl.status', $request->input('status'));
        }

        // Sort by request if exist
        if ($request->has('sortColumn') && !empty($request->input('sortColumn'))) {
            $query->orderBy($request->input('sortColumn'), $request->input("sortOrder"));
        } else {
            $query->orderBy('memo_penyaluran_tjsl.updated_at', "DESC");
        }

        $data = $query->paginate($request->get('per_page', 10));

        $jumlahAnggaranPerTermin = AssessmentTJSL::query()
            ->whereNotNull('memo_penyaluran_ke')
            ->select('memo_penyaluran_ke as penyaluran_ke', DB::raw('SUM(jumlah_bantuan_disetujui) as anggaran_program_tjsl'))
            ->groupBy('memo_penyaluran_ke')
            ->orderBy('memo_penyaluran_ke')
            ->get()
            ->keyBy('penyaluran_ke');

        // Mapping in to the item list
        $data->getCollection()->transform(function ($item) use ($jumlahAnggaranPerTermin) {
            $item->anggaran_program_tjsl = $jumlahAnggaranPerTermin[$item->penyaluran_ke]->anggaran_program_tjsl ?? 0;
            return $item;
        });

        return [
            'data' => $data,
            'jumlahAnggaranPerTermin' => $jumlahAnggaranPerTermin->values(),
        ];
    }

    public function listViewOnly(Request $request)
    {
        $query = MemoPenyaluran::query()
            ->select([
                'memo_penyaluran_tjsl.id',
                'memo_penyaluran_tjsl.penyaluran_ke',
                'memo_penyaluran_tjsl.nomor_penyaluran',
                'memo_penyaluran_tjsl.tanggal',
                'memo_payung_tjsl.tahun',
                'memo_payung_tjsl.nomor_memo',
                'status_tjsl.status',
                DB::raw('(SELECT SUM(jumlah_bantuan_disetujui) FROM assessment_tjsl WHERE assessment_tjsl.memo_penyaluran_ke = memo_penyaluran_tjsl.penyaluran_ke) as jumlah_anggaran_total'),
            ])
            ->leftJoin('memo_payung_tjsl', 'memo_penyaluran_tjsl.memo_payung_id', '=', 'memo_payung_tjsl.id')
            ->leftJoin('status_tjsl', 'memo_penyaluran_tjsl.status_id', '=', 'status_tjsl.id')
            ->where('status_tjsl.status', 'Selesai');


        // Filter by search term if provided
        if ($request->has('search') && !empty($request->input("search"))) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('memo_penyaluran_tjsl.penyaluran_ke', 'like', '%' . $search . '%')
                    ->orWhere('memo_payung_tjsl.nomor_memo', 'like', '%' . $search . '%')
                    ->orWhere('memo_penyaluran_tjsl.nomor_penyaluran', 'like', '%' . $search . '%')
                    ->orWhere(DB::raw("FORMAT(memo_penyaluran_tjsl.tanggal, 'dd/MM/yyyy')"), 'like', "%$search%")
                    ->orWhere('memo_payung_tjsl.tahun', 'like', '%' . $search . '%')
                    ->orWhereRaw('(SELECT SUM(jumlah_bantuan_disetujui) FROM assessment_tjsl WHERE assessment_tjsl.memo_penyaluran_ke = memo_penyaluran_tjsl.penyaluran_ke) like ?', ['%' . $search . '%']);
            });
        }
        // Filter by year if provided
        if ($request->has('year') && !empty($request->input('year'))) {
            $query->where('memo_payung_tjsl.tahun', $request->input('year'));
        }
        if ($request->has('status') && !empty($request->input('status'))) {
            $query->where('status_tjsl.status', $request->input('status'));
        }

        // Sort by request if exist
        if ($request->has('sortColumn') && !empty($request->input('sortColumn'))) {
            $query->orderBy($request->input('sortColumn'), $request->input("sortOrder"));
        } else {
            $query->orderBy('memo_penyaluran_tjsl.updated_at', "DESC");
        }

        $data = $query->paginate($request->get('per_page', 10));

        $jumlahAnggaranPerTermin = AssessmentTJSL::query()
            ->whereNotNull('memo_penyaluran_ke')
            ->select('memo_penyaluran_ke as penyaluran_ke', DB::raw('SUM(jumlah_bantuan_disetujui) as anggaran_program_tjsl'))
            ->groupBy('memo_penyaluran_ke')
            ->orderBy('memo_penyaluran_ke')
            ->get()
            ->keyBy('penyaluran_ke');

        // Mapping in to the item list
        $data->getCollection()->transform(function ($item) use ($jumlahAnggaranPerTermin) {
            $item->anggaran_program_tjsl = $jumlahAnggaranPerTermin[$item->penyaluran_ke]->anggaran_program_tjsl ?? 0;
            return $item;
        });

        return [
            'data' => $data,
            'jumlahAnggaranPerTermin' => $jumlahAnggaranPerTermin->values(),
        ];
    }

    public function sektorList(Request $request)
    {
        // Get id for Selesai Status
        $status = StatusTJSL::where('status', 'Selesai')->first();
        $tahun = $request->input('tahun', date('Y'));

        $query = AssessmentTJSL::query()
            ->select([
                'proposal_tjsl.no_proposal as no_proposal',
                'lembaga_penerima_bantuan_tjsl.nama as nama_lembaga_penerima_bantuan',
                'tema_tjsl.tema as tema',
                'proposal_tjsl.program_kegiatan as program_kegiatan',
                'assessment_tjsl.jumlah_bantuan_disetujui as anggaran_yang_disetujui',
            ])
            ->where('assessment_tjsl.tahun_penyaluran', $tahun)
            ->join('proposal_tjsl', 'assessment_tjsl.proposal_id', '=', 'proposal_tjsl.id')
            ->leftJoin('lembaga_penerima_bantuan_tjsl', 'proposal_tjsl.lembaga_penerima_bantuan_id', '=', 'lembaga_penerima_bantuan_tjsl.id')
            ->leftJoin('tema_tjsl', 'assessment_tjsl.tema_id', '=', 'tema_tjsl.id');

        if ($request->has('penyaluran_ke') && !empty($request->input('penyaluran_ke'))) {
            $query->where('assessment_tjsl.memo_penyaluran_ke', $request->input('penyaluran_ke'));
        }

        // Filter by sektor if provided
        if ($request->has('sektor') && !empty($request->input('sektor'))) {
            $query->where('tema_tjsl.tema', $request->input('sektor'));
        }

        // Filter by status
        if ($status) {
            $query->where('assessment_tjsl.status_id', $status->id);
        } else {
            $query->where('assessment_tjsl.status_id', 0);
        }

        $data = $query->paginate($request->get('per_page', 10));

        return [
            'data' => $data
        ];
    }

    public function create()
    {
        $memoPayung = MemoPayung::whereNull('deleted_at')
            ->where('status_id', 4)
            ->select('id', 'tahun', 'nomor_memo')
            ->orderBy('tahun', 'asc')
            ->get();

        $dataMemoPayung = [];
        foreach ($memoPayung as $value) {
            $dataMemoPayung[] = [
                "id" => $value->id,
                "tahun" => $value->tahun,
                "nomor_memo" => $value->nomor_memo,
            ];
        }

        $assessmentPenyaluranKe = AssessmentTJSL::query()
            ->whereNotNull('memo_penyaluran_ke')
            ->join('proposal_tjsl', 'assessment_tjsl.proposal_id', '=', 'proposal_tjsl.id')
            ->select('assessment_tjsl.memo_penyaluran_ke', 'proposal_tjsl.tahun')
            ->distinct()
            ->orderBy('assessment_tjsl.memo_penyaluran_ke')
            ->get()
            ->toArray();

        $usedPenyaluranKe = MemoPenyaluran::query()
            ->whereNotNull('penyaluran_ke')
            ->pluck('penyaluran_ke')
            ->toArray();

        $jumlahAnggaranPerTermin = AssessmentTJSL::query()
            ->whereNotNull('memo_penyaluran_ke')
            ->select('memo_penyaluran_ke as penyaluran_ke', DB::raw('SUM(jumlah_bantuan_disetujui) as jumlah_anggaran_total'))
            ->groupBy('memo_penyaluran_ke')
            ->orderBy('memo_penyaluran_ke')
            ->get();

        return Inertia::render('TJSL/MasterData/MemoPenyaluran/Create', [
            "memoPayungs" => $dataMemoPayung,
            "assessmentPenyaluranKe" => $assessmentPenyaluranKe,
            "jumlahAnggaranPerTermin" => $jumlahAnggaranPerTermin,
            "usedPenyaluranKe" => $usedPenyaluranKe,
        ]);
    }

    public function detail($id)
    {

        if (empty($id)) :
            return redirect()->route("tjsl.memo-penyaluran.index");
        endif;
        // Get Detail Memo Penyaluran
        $details = MemoPenyaluran::query()
            ->select(
                'memo_penyaluran_tjsl.id',
                'memo_penyaluran_tjsl.penyaluran_ke',
                'memo_penyaluran_tjsl.nomor_penyaluran',
                'memo_penyaluran_tjsl.perihal',
                'memo_penyaluran_tjsl.tanggal',
                'memo_penyaluran_tjsl.dokument',
                'memo_payung_tjsl.tahun',
                'status_tjsl.status',
                'memo_payung_tjsl.nomor_memo',
                'memo_payung_tjsl.anggaran_program_tjsl',
            )
            ->leftJoin('memo_payung_tjsl', 'memo_penyaluran_tjsl.memo_payung_id', '=', 'memo_payung_tjsl.id')
            ->leftJoin('status_tjsl', 'memo_penyaluran_tjsl.status_id', '=', 'status_tjsl.id')
            ->where("memo_penyaluran_tjsl.id", $id)
            ->first();
        if (empty($details)) :
            return redirect()->route("tjsl.memo-penyaluran.index");
        endif;
        // Create logs
        $this->auditCustomLog(MemoPenyaluran::class, "Open Detail Tab", $id);

        $jumlahAnggaranPerTermin = AssessmentTJSL::query()
            ->whereNotNull('memo_penyaluran_ke')
            ->select('memo_penyaluran_ke as penyaluran_ke', DB::raw('SUM(jumlah_bantuan_disetujui) as jumlah_anggaran_total'))
            ->groupBy('memo_penyaluran_ke')
            ->orderBy('memo_penyaluran_ke')
            ->get();

        return Inertia::render("TJSL/MasterData/MemoPenyaluran/Detail", [
            "details" => $details,
            "jumlahAnggaranPerTermin" => $jumlahAnggaranPerTermin,
        ]);
    }

    public function detailViewOnly($id)
    {
        if (empty($id)) :
            return redirect()->route("tjsl.memo-penyaluran.index");
        endif;
        // Get Detail Memo Penyaluran
        $details = MemoPenyaluran::query()
            ->select(
                'memo_penyaluran_tjsl.id',
                'memo_penyaluran_tjsl.penyaluran_ke',
                'memo_penyaluran_tjsl.nomor_penyaluran',
                'memo_penyaluran_tjsl.perihal',
                'memo_penyaluran_tjsl.tanggal',
                'memo_penyaluran_tjsl.dokument',
                'memo_payung_tjsl.tahun',
                'status_tjsl.status',
                'memo_payung_tjsl.nomor_memo',
                'memo_payung_tjsl.anggaran_program_tjsl',
            )
            ->leftJoin('memo_payung_tjsl', 'memo_penyaluran_tjsl.memo_payung_id', '=', 'memo_payung_tjsl.id')
            ->leftJoin('status_tjsl', 'memo_penyaluran_tjsl.status_id', '=', 'status_tjsl.id')
            ->where("memo_penyaluran_tjsl.id", $id)
            ->first();
        if (empty($details)) :
            return redirect()->route("tjsl.memo-penyaluran.index");
        endif;
        // Create logs
        $this->auditCustomLog(MemoPenyaluran::class, "Open Detail Tab", $id);

        $jumlahAnggaranPerTermin = AssessmentTJSL::query()
            ->whereNotNull('memo_penyaluran_ke')
            ->select('memo_penyaluran_ke as penyaluran_ke', DB::raw('SUM(jumlah_bantuan_disetujui) as jumlah_anggaran_total'))
            ->groupBy('memo_penyaluran_ke')
            ->orderBy('memo_penyaluran_ke')
            ->get();

        return Inertia::render("TJSL/MasterData/MemoPenyaluran/ViewOnly/Detail", [
            "details" => $details,
            "jumlahAnggaranPerTermin" => $jumlahAnggaranPerTermin,
        ]);
    }

    public function edit($id)
    {
        if (empty($id)) {
            return redirect()->route("tjsl.memo-penyaluran.index");
        }
        $details = MemoPenyaluran::query()
            ->select(
                'memo_penyaluran_tjsl.id',
                'memo_penyaluran_tjsl.penyaluran_ke',
                'memo_penyaluran_tjsl.nomor_penyaluran as nomor_memo_penyaluran',
                'memo_penyaluran_tjsl.tanggal as tanggal_memo_penyaluran',
                'memo_penyaluran_tjsl.perihal as perihal_memo_penyaluran',
                'memo_penyaluran_tjsl.dokument as file_memo_penyaluran',
                'memo_payung_tjsl.id as memo_payung_id',
                'memo_payung_tjsl.tahun',
                'memo_payung_tjsl.nomor_memo',
                'status_tjsl.status',
            )
            ->leftJoin('memo_payung_tjsl', 'memo_penyaluran_tjsl.memo_payung_id', '=', 'memo_payung_tjsl.id')
            ->leftJoin('status_tjsl', 'memo_penyaluran_tjsl.status_id', '=', 'status_tjsl.id')
            ->where('memo_penyaluran_tjsl.id', $id)
            ->first();

        if (empty($details)) {
            return redirect()->route("tjsl.memo_penyaluran.index");
        }

        $assessmentPenyaluranKe = AssessmentTJSL::query()
            ->whereNotNull('memo_penyaluran_ke')
            ->distinct()
            ->orderBy('memo_penyaluran_ke')
            ->pluck('memo_penyaluran_ke')
            ->toArray();

        // Ambil penyaluran_ke yang sudah dipakai di MemoPenyaluran, kecuali milik data yang sedang diedit
        $usedPenyaluranKe = MemoPenyaluran::query()
            ->whereNotNull('penyaluran_ke')
            ->where('id', '!=', $id)
            ->pluck('penyaluran_ke')
            ->toArray();

        $jumlahAnggaranPerTermin = AssessmentTJSL::query()
            ->whereNotNull('memo_penyaluran_ke')
            ->select('memo_penyaluran_ke as penyaluran_ke', DB::raw('SUM(jumlah_bantuan_disetujui) as jumlah_anggaran_total'))
            ->groupBy('memo_penyaluran_ke')
            ->orderBy('memo_penyaluran_ke')
            ->get();

        return Inertia::render("TJSL/MasterData/MemoPenyaluran/Edit", [
            "details" => $details,
            "assessmentPenyaluranKe" => $assessmentPenyaluranKe,
            "jumlahAnggaranPerTermin" => $jumlahAnggaranPerTermin,
            "usedPenyaluranKe" => $usedPenyaluranKe,
        ]);
    }

    public function update(Request $request)
    {
        $id         = $request->input("id");
        $formData = $request->input('form');
        $fileData = $request->file('form.file_memo_penyaluran');
        $memoPayung = $formData['memo_payung_id'];
        $status = $request->input('status');
        $curUser = Auth::user();
        $diffMemoKe = false;

        $memoPenyaluran = MemoPenyaluran::find($id);

        if (!$memoPenyaluran) {
            return redirect()->route("tjsl.memo-penyaluran.index")->with('error', 'Data not found!');
        }

        $fileNames = [];
        if (!empty($fileData)) {
            if (is_array($fileData)) {
                foreach ($fileData as $file) {
                    $newFileName = fileUploadNameUnix($file->getClientOriginalName());
                    $fileNames[] = $newFileName;
                    $file->storeAs('tjsl/uploads/memo_penyaluran', $newFileName, 'public');
                }
            } else {
                $newFileName = fileUploadNameUnix($fileData->getClientOriginalName());
                $fileNames[] = $newFileName;
                $fileData->storeAs('tjsl/uploads/memo_penyaluran', $newFileName, 'public');
            }
        } else {
            $fileNames = $memoPenyaluran->dokument ? json_decode($memoPenyaluran->dokument, true) : [];
        }

        $status_tjsl = DB::table('status_tjsl')->where('status', $status)->first();
        if ($status_tjsl) {
            $status_id = $status_tjsl->id;
        } else {
            return redirect()->route("tjsl.memo-penyaluran.index")->with('error', 'Status not found!');
        }

        $memoPayung_tjsl = DB::table('memo_payung_tjsl')->where('id', $memoPayung)->first();
        if ($memoPayung_tjsl) {
            $memo_payung_id = $memoPayung_tjsl->id;
        } else {
            return redirect()->route("tjsl.memo-penyaluran.index")->with('error', 'nomor memo not found!');
        }

        $update_data = [
            'memo_payung_id'    => $memo_payung_id,
            'nomor_penyaluran'  => $formData['nomor_memo_penyaluran'],
            'penyaluran_ke'     => $formData['memo_penyaluran_ke'],
            'perihal'           => $formData['perihal_memo_penyaluran'],
            'tanggal'           => !empty($formData['tanggal_memo_penyaluran'])
                ? Carbon::parse($formData['tanggal_memo_penyaluran'])->format('Y-m-d')
                : null,
            'dokument'          => json_encode($fileNames ?? []),
            'status_id'         => $status_tjsl->id,
            'updated_by'        => $curUser->id,
            'updated_at'        => Carbon::now(),
            'status_id'         => $status_id,
        ];


        // Check if memo_penyaluran_ke is different
        // Only run when status changes from 'Draft' to 'Selesai'
        if (
            $memoPenyaluran->penyaluran_ke !== $formData['memo_penyaluran_ke'] &&
            $memoPenyaluran->status_id == 4 &&
            $update_data['status_id'] === 4
        ) {
            $diffMemoKe = true;
            $this->revertKomitmen($memoPayung_tjsl->tahun, $memoPenyaluran);
        }

        DB::beginTransaction();

        try {
            $memoPenyaluran->update($update_data);

            if ($diffMemoKe && $update_data['status_id'] === 4) {
                // If penyaluran_ke is different, recalculate komitmen
                $this->calculateKomitmen($formData['memo_penyaluran_ke'], $memoPayung_tjsl->tahun);
            }

            $this->saveLog('memo_penyaluran_tjsl', $memoPenyaluran->id, "update record status : " . $status, $curUser->id);
            DB::commit();
            return redirect()->route("tjsl.memo-penyaluran.index")->with('success', 'Data updated successfully!');
        } catch (\Throwable $th) {
            DB::rollBack();
            Log::error('Error update Memo Penyaluran: ' . $th->getMessage());
            return redirect()->route("tjsl.memo-penyaluran.index")->with('error', 'Something went wrong!');
        }
    }

    public function refreshDetail($id)
    {
        if (empty($id)) {
            return response()->json(['error' => 'ID not provided'], 400);
        }

        // Get Detail Memo Penyaluran
        $details = MemoPenyaluran::with(['memoPayung', 'users', 'status'])
            ->where("id", $id)->first();

        if (empty($details)) {
            return response()->json(['error' => 'Record not found'], 404);
        }

        return response()->json([
            "details" => $details
        ]);
    }

    public function store(Request $request)
    {
        $formData   = $request->input('form');
        $fileData   = $request->file('form.file_memo_penyaluran');
        $memoPayung   = $formData['memo_payung_id'] ?? null;
        $status     = $request->input("status");
        $curUser    = Auth::user();

        if (!empty($fileData)) {
            $fileNames = [];
            if (is_array($fileData)) {
                foreach ($fileData as $file) {
                    $newFileName = fileUploadNameUnix($file->getClientOriginalName());
                    $fileNames[] = $newFileName;
                    $file->storeAs('tjsl/uploads/memo_penyaluran', $newFileName, 'public');
                }
            } else {
                $newFileName = fileUploadNameUnix($fileData->getClientOriginalName());
                $fileNames[] = $newFileName;
                $fileData->storeAs('tjsl/uploads/memo_penyaluran', $newFileName, 'public');
            }
        }

        $status_tjsl = StatusTJSL::where('status', $status)->first();

        if (!$status_tjsl) {
            return redirect()->route("tjsl.memo-penyaluran.index")->with('error', 'Status not found!');
        }

        $memoPayung_tjsl = MemoPayung::where('id', $memoPayung)->first();

        if ($memoPayung_tjsl) {
            $memo_payung_id = $memoPayung_tjsl->id;
        } else {
            return redirect()->route("tjsl.memo-penyaluran.index")->with('error', 'nomor memo not found!');
        }

        $save_data = [
            'memo_payung_id' => $memo_payung_id,
            'nomor_penyaluran' => $formData['nomor_memo_penyaluran'],
            'penyaluran_ke' => $formData['penyaluran_ke'],
            'perihal' => $formData['perihal_memo_penyaluran'],
            'tanggal' => !empty($formData['tanggal_memo_penyaluran'])
                ? Carbon::parse($formData['tanggal_memo_penyaluran'])->format('Y-m-d')
                : null,
            'dokument' => json_encode($fileNames ?? []),
            'status_id' => $status_tjsl->id,
            'created_by' => $curUser->id,
            'updated_by' => $curUser->id,
            'created_at' => Carbon::now(),
            'updated_at' => Carbon::now(),
        ];

        DB::beginTransaction();

        try {
            $create = MemoPenyaluran::create($save_data);

            if ($status == 'Selesai'):
                $this->calculateKomitmen($save_data['penyaluran_ke'], $memoPayung_tjsl->tahun);
            endif;

            $this->saveLog('memo_penyaluran_tjsl', $create->id, "create new record status : " . $status, $curUser->id);

            DB::commit();
            return redirect()->route("tjsl.memo-penyaluran.index")->with('success', 'Data saved successfully!!');
        } catch (\Throwable $th) {
            DB::rollBack();

            Log::error('Error create Memo Penyaluran : ' . $th->getMessage());

            return redirect()->route("tjsl.memo-penyaluran.index")->with('error', 'Something went wrong!');
        }
    }

    public function getDataMemoPayung(Request $request)
    {
        $memo_payung_id = $request->input("memo_payung_id");
        $memoPayung = MemoPayung::find($memo_payung_id);
        return response()->json([
            'memoPayungs' => $memoPayung,
        ]);
    }

    public function getSektor(Request $request)
    {
        $sektors = DB::table('assessment_tjsl')
            ->join('tema_tjsl', 'assessment_tjsl.tema_id', '=', 'tema_tjsl.id')
            ->select('tema_tjsl.id', 'tema_tjsl.tema')
            ->distinct()
            ->orderBy('tema_tjsl.tema');
        if ($request->has('penyaluran_ke') && !empty($request->input('penyaluran_ke'))) {
            $sektors->where('assessment_tjsl.memo_penyaluran_ke', $request->input('penyaluran_ke'));
        }
        $result = $sektors->get();
        return response()->json($result);
    }

    public function getHistoryLogs($id)
    {
        $query = LogHistoryTjsl::select('history_changes_log_tjsl.id', 'users.name as name', 'history_changes_log_tjsl.created_at', 'history_changes_log_tjsl.actions', 'history_changes_log_tjsl.modules')
            ->leftJoin('users', 'users.id', '=', 'history_changes_log_tjsl.created_by')
            ->where('ids_primary_module', $id)
            ->where('modules', 'memo_penyaluran_tjsl')
            ->orderBy('history_changes_log_tjsl.created_at', 'DESC')
            ->get();

        return [
            'data' => $query
        ];
    }

    public function delete($id)
    {
        $memoPenyaluran = MemoPenyaluran::find($id);

        if (!$memoPenyaluran) return;

        DB::beginTransaction();
        try {

            // Delete Memo Penyaluran
            $memoPenyaluran->delete();

            // Delete log
            $this->deleteLog('memo_penyaluran_tjsl', $id);

            DB::commit();

            return true;
        } catch (\Exception $e) {
            DB::rollback();
            Log::error('Error deleting Memo Penyaluran: ' . $e->getMessage());
            return false;
        }
    }

    public function download($id)
    {
        $search = MemoPenyaluran::find($id);
        $curUser = Auth::user();
        $fileNotExist = [];

        if (empty($search)) return redirect()->route("tjsl.memo-penyaluran.index")->with('error', 'Data not found!');


        $files = json_decode($search->dokument);

        if (empty($files)) return redirect()->route("tjsl.memo-penyaluran.index")->with('error', 'No file can be downloaded!');
        foreach ($files as $key => $file) :
            $fullPath = public_path('storage/tjsl/uploads/memo_penyaluran/' . $file);

            if (!File::exists($fullPath)) :
                $fileNotExist[] = $file;
            endif;

        endforeach;

        if (count($fileNotExist) === count($files)) return redirect()->route("tjsl.memo-penyaluran.index")->with('error', 'No file can be downloaded!');

        // Create a new zip file
        $zip = new ZipArchive();
        $zipFileName = 'memo_penyaluran_' . $search->nama_file_assessment . '.zip';
        $zipFilePath = storage_path('app/public/' . $zipFileName);

        if ($zip->open($zipFilePath, ZipArchive::CREATE) !== TRUE) {
            return redirect()->route("tjsl.memo-penyaluran.index")->with('error', 'Failed to create zip file!');
        }

        // Add files to the zip archive
        foreach ($files as $file) {
            // Get the full path to the file in public/storage/uploads
            $fullPath = public_path('storage/tjsl/uploads/memo_penyaluran/' . $file);

            // Add file to the zip with its base name (without the full path)
            $zip->addFile($fullPath, basename($fullPath));
        }

        // Close the zip file
        $zip->close();

        $saveLog = $this->saveLog('memo_penyaluran_tjsl', $id, "download dokumen memo penyaluran", $curUser->id);

        // Create logs
        $this->auditCustomLog(MemoPenyaluran::class, "Download", $id);

        // Return the zip file as a download response
        return response()->download($zipFilePath)->deleteFileAfterSend(true);
    }

    public function calculateKomitmen($memo_ke, $tahun)
    {
        $komitmen = AssessmentTJSL::where('memo_penyaluran_ke', $memo_ke)
            ->where('tahun_penyaluran', $tahun)
            ->get();

        if (!$komitmen) return;

        // Update on anggaran_details_tjsl base on tahun and tema_id on assessment_tjsl
        $anggaran = AnggaranTjsl::where("tahun", $tahun)->first();

        if (!$anggaran) return;

        // Total all Komitmen
        $totalKomitmen = $anggaran->anggaranDetails()->sum('komitmen') + $komitmen->sum('jumlah_bantuan_disetujui');

        // Group komitmen by tema_id and sum jumlah_bantuan_disetujui
        $komitmenByTema = $komitmen->groupBy('tema_id')->map(function ($group) {
            return $group->sum('jumlah_bantuan_disetujui');
        });

        // Prepare and perform bulk update for anggaran_details_tjsl
        foreach ($komitmenByTema as $temaId => $jumlahDisetujui) {
            $anggaranDetails = $anggaran->anggaranDetails()->where('tema_id', $temaId)->first();
            if (!$anggaranDetails) continue;

            $komitmenPersen = $anggaranDetails->alokasi > 0 ? round((($jumlahDisetujui + $anggaranDetails->komitmen) / $anggaranDetails->alokasi) * 100, 2) : 0;
            $sisaAnggaranKomitmen = $anggaranDetails->alokasi - ($jumlahDisetujui + $anggaranDetails->komitmen);
            $sisaAnggaranKomitmenPersen = $anggaranDetails->alokasi > 0 ? round(($sisaAnggaranKomitmen / $anggaranDetails->alokasi) * 100, 2) : 0;

            $anggaranDetails->update([
                'komitmen' => $anggaranDetails->komitmen + $jumlahDisetujui,
                'komitmen_persen' => $komitmenPersen,
                'sisa_anggaran_komitmen' => $sisaAnggaranKomitmen,
                'sisa_anggaran_komitmen_persen' => $sisaAnggaranKomitmenPersen,
                'updated_by' => Auth::id(),
                'updated_at' => Carbon::now(),
            ]);
        }

        // Update total_komitmen
        $anggaran->update([
            'total_komitmen' => $totalKomitmen,
            'updated_by' => Auth::id(),
            'updated_at' => Carbon::now(),
        ]);
    }

    public function revertKomitmen($tahun, $memo)
    {
        // Revert data anggaran base on memo
        $anggaran = AnggaranTjsl::where("tahun", $tahun)->first();

        if (!$anggaran) return;

        $listAssessmentOld = AssessmentTJSL::where('memo_penyaluran_ke', $memo->penyaluran_ke)
            ->where('tahun_penyaluran', $tahun)
            ->get();

        if ($listAssessmentOld->isEmpty()) return;

        $totalKomitmen = $anggaran->anggaranDetails()->sum('komitmen') - $listAssessmentOld->sum('jumlah_bantuan_disetujui');

        // Revert each assessment
        foreach ($listAssessmentOld as $assessment) {

            $anggaranDetailsOld = $anggaran->anggaranDetails()->where('tema_id', $assessment->tema_id)->first();

            $komitmen = $anggaranDetailsOld->komitmen - $assessment->jumlah_bantuan_disetujui;
            $sisaAnggaranKomitmen = $anggaranDetailsOld->alokasi - $komitmen;

            $anggaranDetailsOld->update([
                'komitmen' => $komitmen,
                'komitmen_persen' => $komitmen > 0 ? round(($komitmen / $totalKomitmen) * 100, 2) : 0,
                'sisa_anggaran_komitmen' => $sisaAnggaranKomitmen,
                'sisa_anggaran_komitmen_persen' => $anggaranDetailsOld->alokasi > 0 ? round(($sisaAnggaranKomitmen / $anggaranDetailsOld->alokasi) * 100, 2) : 0,
                'updated_by' => Auth::id(),
                'updated_at' => Carbon::now(),
            ]);
        }

        // Revert total on anggaran
        $anggaran->update([
            'total_komitmen' => $totalKomitmen,
            'updated_by' => Auth::id(),
            'updated_at' => Carbon::now(),
        ]);
    }
}
