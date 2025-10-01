<?php

namespace App\Http\Controllers\TJSL\MemoPayung;

use App\Domain\TJSL\LogHistory\Models\LogHistoryTjsl;
use App\Domain\TJSL\LogHistory\Traits\LogHistoryTjslTraits;
use App\Domain\TJSL\MasterData\Models\MemoPayung;
use App\Http\Controllers\Controller;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;

class IndexController extends Controller
{
    use LogHistoryTjslTraits;

    public function Index()
    {
        $currentYear = date('Y');
        $disableButtonAdd = false;
        $exists = MemoPayung::where('tahun', $currentYear)->exists();
        if ($exists) {
            $disableButtonAdd = true;
        }
        return Inertia::render('TJSL/MasterData/MemoPayung/Index', [
            'disableButtonAdd' => $disableButtonAdd,
        ]);
    }

    public function indexViewOnly()
    {
        return Inertia::render('TJSL/MasterData/MemoPayung/ViewOnly/Index', [
            'disableButtonAdd' => true,
        ]);
    }

    public function list(Request $request)
    {
        $query = MemoPayung::query()
            ->leftJoin('status_tjsl', 'memo_payung_tjsl.status_id', '=', 'status_tjsl.id')
            ->select(
                'memo_payung_tjsl.id',
                'memo_payung_tjsl.tahun',
                'memo_payung_tjsl.nomor_memo',
                'memo_payung_tjsl.perihal_memo',
                'memo_payung_tjsl.tanggal_memo',
                'memo_payung_tjsl.dokument',
                'status_tjsl.status as status',
                DB::raw("FORMAT(CAST(tanggal_memo AS DATE), 'dd/MM/yyyy') as tanggal_memo_formatted")
            );

        // Filter by search term if provided
        if ($request->has('search') || !empty($request->input("search"))) {

            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('tahun', 'like', '%' . $search . '%')
                    ->orWhere('nomor_memo', 'like', '%' . $search . '%')
                    ->orWhere('perihal_memo', 'like', '%' . $search . '%')
                    ->orWhere(DB::raw("FORMAT(CAST(tanggal_memo AS DATE), 'dd/MM/yyyy')"), 'like', '%' . $search . '%')
                    ->orWhere('status', 'like', '%' . $search . '%');
            });
        }

        // Filter by year if provided
        if ($request->has('year') && !empty($request->input('year'))) {
            $query->where('tahun', $request->input('year'));
        }

        // Filter by status if provided
        if ($request->has('status') && !empty($request->input('status'))) {
            $query->where('status', $request->input('status'));
        }

        // Sort by request if exist
        if ($request->has('sortColumn') && !empty($request->input('sortColumn'))) :
            $query->orderBy($request->input('sortColumn'), $request->input("sortOrder"));
        else :
            $query->orderBy('memo_payung_tjsl.updated_at', "DESC");
        endif;

        $data = $query->paginate($request->get('per_page', 10));

        return [
            'data' => $data
        ];
    }

    public function listViewOnly(Request $request)
    {
        $query = MemoPayung::query()
            ->leftJoin('status_tjsl', 'memo_payung_tjsl.status_id', '=', 'status_tjsl.id')
            ->select(
                'memo_payung_tjsl.id',
                'memo_payung_tjsl.tahun',
                'memo_payung_tjsl.nomor_memo',
                'memo_payung_tjsl.perihal_memo',
                'memo_payung_tjsl.tanggal_memo',
                'memo_payung_tjsl.dokument',
                'status_tjsl.status as status',
                DB::raw("FORMAT(CAST(tanggal_memo AS DATE), 'dd/MM/yyyy') as tanggal_memo_formatted")
            )
            ->where('status_tjsl.status', 'Selesai');

        // Filter by search term if provided
        if ($request->has('search') || !empty($request->input("search"))) {

            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('tahun', 'like', '%' . $search . '%')
                    ->orWhere('nomor_memo', 'like', '%' . $search . '%')
                    ->orWhere('perihal_memo', 'like', '%' . $search . '%')
                    ->orWhere(DB::raw("FORMAT(CAST(tanggal_memo AS DATE), 'dd/MM/yyyy')"), 'like', '%' . $search . '%')
                    ->orWhere('status', 'like', '%' . $search . '%');
            });
        }

        // Filter by year if provided
        if ($request->has('year') && !empty($request->input('year'))) {
            $query->where('tahun', $request->input('year'));
        }

        // Filter by status if provided
        if ($request->has('status') && !empty($request->input('status'))) {
            $query->where('status', $request->input('status'));
        }

        // Sort by request if exist
        if ($request->has('sortColumn') && !empty($request->input('sortColumn'))) :
            $query->orderBy($request->input('sortColumn'), $request->input("sortOrder"));
        else :
            $query->orderBy('memo_payung_tjsl.updated_at', "DESC");
        endif;

        $data = $query->paginate($request->get('per_page', 10));

        return [
            'data' => $data
        ];
    }

    public function create()
    {
        return Inertia::render('TJSL/MasterData/MemoPayung/Create');
    }

    public function store(Request $request)
    {
        $formData   = $request->input('form');
        $fileData   = $request->file('form');
        $status     = $request->input("status");
        $fileNames  = [];
        $curUser    = Auth::user();

        if (empty($formData) && empty($fileData)) return;

        if (!empty($fileData)):

            foreach ($fileData["dokumen_memo"] as $key => $value) :
                $newFileName = fileUploadNameUnix($value->getClientOriginalName());
                $fileNames[] = $newFileName;
                $path = $value->storeAs('tjsl/uploads/memo_payung_tjsl', $newFileName, 'public'); // Store in the public/uploads directory
            endforeach;

        endif;

        $status_tjsl = DB::table('status_tjsl')->where('status', $status)->first();
        if ($status_tjsl) {
            $status_id = $status_tjsl->id;
        } else {
            // Handle the case where the status is not found
            return redirect()->route("tjsl.memo-payung.index")->with('error', 'Status not found!');
        }

        $save_data = [
            'tahun'         => $formData["tahun_memo_payung"],
            'nomor_memo'    => $formData["nomor_memo"],
            'perihal_memo'  => $formData["perihal_memo"],
            'tanggal_memo'  => Carbon::parse($formData["tanggal_memo"])->format('Y-m-d'),
            'dokument'      => json_encode($fileNames),
            'anggaran_program_tjsl' => (int) str_replace('.', '', $formData["anggaran_program_tjsl"]),
            'anggaran_program_bantuan_pumk' => (int) str_replace('.', '', $formData["anggaran_program_bantuan_pumk"]),
            'anggaran_program_bantuan_smi_berbagi' => (int) str_replace('.', '', $formData["anggaran_program_bantuan_smi_berbagi"]),
            'created_by'    => $curUser->id,
            'updated_by'    => $curUser->id,
            'created_at'    => Carbon::now(),
            'updated_at'    => Carbon::now(),
            'status_id'     => $status_id,
        ];

        DB::beginTransaction();

        try {
            // Save data
            $create = MemoPayung::create($save_data);

            // Save Log
            $saveLog = $this->saveLog('memo_payung_tjsl', $create->id, "create new record status : " . $status, 1);

            DB::commit();

            return redirect()->route("tjsl.memo-payung.index")->with('success', 'Data saved successfully!!');
        } catch (\Throwable $th) {
            DB::rollBack();

            Log::error('Error create Memo Payung: ' . $th->getMessage());

            return redirect()->route("tjsl.memo-payung.index")->with('error', 'Something went wrong!');
        }
    }

    public function detail($id)
    {
        if (empty($id)) :
            return redirect()->route("tjsl.memo-payung.index");
        endif;

        // Get Detail PUMK
        $details = MemoPayung::join('status_tjsl', 'memo_payung_tjsl.status_id', '=', 'status_tjsl.id')
            ->where("memo_payung_tjsl.id", $id)
            ->select(
                'memo_payung_tjsl.id',
                'memo_payung_tjsl.tahun',
                'memo_payung_tjsl.nomor_memo',
                'memo_payung_tjsl.perihal_memo',
                'memo_payung_tjsl.tanggal_memo',
                'memo_payung_tjsl.dokument',
                'memo_payung_tjsl.anggaran_program_tjsl',
                'memo_payung_tjsl.anggaran_program_bantuan_pumk',
                'memo_payung_tjsl.anggaran_program_bantuan_smi_berbagi',
                'status_tjsl.status as status',

            )
            ->first();

        if (empty($details)) :
            return redirect()->route("tjsl.memo-payung.index");
        endif;

        // Create logs
        $this->auditCustomLog(MemoPayung::class, "Open Detail Tab", $id);

        return Inertia::render("TJSL/MasterData/MemoPayung/Detail", [
            "details" => $details
        ]);
    }

    public function detailViewOnly($id)
    {
        if (empty($id)) :
            return redirect()->route("tjsl.memo-payung-view.index");
        endif;

        // Get Detail PUMK
        $details = MemoPayung::join('status_tjsl', 'memo_payung_tjsl.status_id', '=', 'status_tjsl.id')
            ->where("memo_payung_tjsl.id", $id)
            ->select(
                'memo_payung_tjsl.id',
                'memo_payung_tjsl.tahun',
                'memo_payung_tjsl.nomor_memo',
                'memo_payung_tjsl.perihal_memo',
                'memo_payung_tjsl.tanggal_memo',
                'memo_payung_tjsl.dokument',
                'memo_payung_tjsl.anggaran_program_tjsl',
                'memo_payung_tjsl.anggaran_program_bantuan_pumk',
                'memo_payung_tjsl.anggaran_program_bantuan_smi_berbagi',
                'status_tjsl.status as status',

            )
            ->first();

        if (empty($details)) :
            return redirect()->route("tjsl.memo-payung.index");
        endif;

        // Create logs
        $this->auditCustomLog(MemoPayung::class, "Open Detail Tab", $id);

        return Inertia::render("TJSL/MasterData/MemoPayung/ViewOnly/Detail", [
            "details" => $details
        ]);
    }

    public function edit($id)
    {
        if (empty($id)) return;

        // Get Detail PUMK
        $details = MemoPayung::join('status_tjsl', 'memo_payung_tjsl.status_id', '=', 'status_tjsl.id')
            ->where("memo_payung_tjsl.id", $id)
            ->select(
                'memo_payung_tjsl.id',
                'memo_payung_tjsl.tahun',
                'memo_payung_tjsl.nomor_memo',
                'memo_payung_tjsl.perihal_memo',
                'memo_payung_tjsl.tanggal_memo',
                'memo_payung_tjsl.dokument',
                'memo_payung_tjsl.anggaran_program_tjsl',
                'memo_payung_tjsl.anggaran_program_bantuan_pumk',
                'memo_payung_tjsl.anggaran_program_bantuan_smi_berbagi',
                'status_tjsl.status as status',

            )
            ->first();

        if (empty($details)) return;

        // Create logs
        $this->auditCustomLog(MemoPayung::class, "Open Edit Tab", $id);

        return Inertia::render("TJSL/MasterData/MemoPayung/Edit", [
            "details" => $details
        ]);
    }

    public function update(Request $request)
    {
        $formData   = $request->input('form');
        $fileData   = $request->file('form');
        $status     = $request->input("status");
        $id         = $request->input("id");
        $curUser    = Auth::user();
        $fileNames = [];

        if (empty($formData) && empty($fileData)) return;

        $status_tjsl = DB::table('status_tjsl')->where('status', $status)->first();
        if ($status_tjsl) {
            $status_id = $status_tjsl->id;
        } else {
            // Handle the case where the status is not found
            return redirect()->route("tjsl.memo-payung.index")->with('error', 'Status not found!');
        }

        $save_data = [
            'tahun'         => $formData["tahun_memo_payung"],
            'nomor_memo'    => $formData["nomor_memo"],
            'perihal_memo'  => $formData["perihal_memo"],
            'tanggal_memo'  => Carbon::parse($formData["tanggal_memo"])->format('Y-m-d'),
            'anggaran_program_tjsl' => (int) str_replace('.', '', $formData["anggaran_program_tjsl"]),
            'anggaran_program_bantuan_pumk' => (int) str_replace('.', '', $formData["anggaran_program_bantuan_pumk"]),
            'anggaran_program_bantuan_smi_berbagi' => (int) str_replace('.', '', $formData["anggaran_program_bantuan_smi_berbagi"]),
            'created_by'    => $curUser->id,
            'updated_by'    => $curUser->id,
            'created_at'    => Carbon::now(),
            'updated_at'    => Carbon::now(),
            'status_id'        => $status_id,
        ];

        if (!empty($fileData)):

            foreach ($fileData["dokumen_memo"] as $key => $value) :
                $newFileName = fileUploadNameUnix($value->getClientOriginalName());
                $fileNames[] = $newFileName;
                $path = $value->storeAs('tjsl/uploads/memo_payung_tjsl', $newFileName, 'public'); // Store in the public/uploads directory
            endforeach;

            $save_data["dokument"] = json_encode($fileNames);

        endif;

        DB::beginTransaction();

        try {
            // update data
            $update = MemoPayung::where('id', $id)->update($save_data);

            $saveLog = $this->saveLog('memo_payung_tjsl', $id, "update record status : " . $status, $curUser->id);

            DB::commit();

            return redirect()->route("tjsl.memo-payung.index")->with('success', 'Data updated successfully!!');
        } catch (\Throwable $th) {

            DB::rollBack();

            Log::error('Error update Assessment: ' . $th->getMessage());

            return redirect()->route("tjsl.memo-payung.index")->with('error', 'Something went wrong!');
        }
    }

    public function getHistoryLogs($id)
    {
        $query = LogHistoryTjsl::select('history_changes_log_tjsl.id', 'users.name as name', 'history_changes_log_tjsl.created_at', 'history_changes_log_tjsl.actions', 'history_changes_log_tjsl.modules')
            ->leftJoin('users', 'users.id', '=', 'history_changes_log_tjsl.created_by')
            ->where('ids_primary_module', $id)
            ->where('modules', 'memo_payung_tjsl')
            ->orderBy('history_changes_log_tjsl.created_at', 'DESC')
            ->get();

        return [
            'data' => $query
        ];
    }

    public function checkNomorMemoUnique(Request $request)
    {
        $nomorMemo = $request->input('nomor_memo');
        $id = $request->input('id'); // For edit case

        $query = MemoPayung::where('nomor_memo', $nomorMemo);

        if ($id) {
            // Check if the nomor_memo belongs to the same record (no need to check uniqueness)
            $current = MemoPayung::where('id', $id)->first();
            if ($current && $current->nomor_memo === $nomorMemo) {
                return response()->json(['unique' => true]);
            }
            $query->where('id', '!=', $id);
        }

        $exists = $query->exists();

        return response()->json(['unique' => !$exists]);
    }

    public function delete($id)
    {
        $checkExist = MemoPayung::find($id);

        if (empty($checkExist)) return;

        DB::beginTransaction();

        try {

            $checkExist->delete();
            $this->deleteLog("memo_payung_tjsl", $id);
            DB::commit();

            return true;
        } catch (\Throwable $th) {
            DB::rollBack();

            Log::error('Error delete Memo Payung: ' . $th->getMessage());
            return false;
        }
    }

    public function downloadFile($id)
    {
        $checkExist = MemoPayung::find($id);

        if (empty($checkExist) || empty($checkExist->dokument)) return;

        $fileNames = json_decode($checkExist->dokument);
        if (empty($fileNames) || !is_array($fileNames)) return;

        // If there's only one file, download it directly
        if (count($fileNames) === 1) {
            $filePath = storage_path('app/public/tjsl/uploads/memo_payung_tjsl/' . $fileNames[0]);
            if (!file_exists($filePath)) {
                return redirect()->back()->with('error', 'File not found!');
            }
            return response()->download($filePath);
        }

        // If multiple files, create a ZIP archive
        $zipFileName = 'memo_payung_tjsl_' . $id . '.zip';
        $zipFilePath = storage_path('app/public/tjsl/uploads/memo_payung_tjsl/' . $zipFileName);

        $zip = new \ZipArchive();
        if ($zip->open($zipFilePath, \ZipArchive::CREATE | \ZipArchive::OVERWRITE) !== true) {
            return redirect()->back()->with('error', 'Could not create ZIP file!');
        }

        foreach ($fileNames as $fileName) {
            $filePath = storage_path('app/public/tjsl/uploads/memo_payung_tjsl/' . $fileName);
            if (file_exists($filePath)) {
                $zip->addFile($filePath, $fileName);
            }
        }

        $zip->close();

        if (!file_exists($zipFilePath)) {
            return redirect()->back()->with('error', 'ZIP file not found!');
        }

        return response()->download($zipFilePath)->deleteFileAfterSend(true);
    }
}
