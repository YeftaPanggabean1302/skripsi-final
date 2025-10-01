<?php

namespace App\Http\Controllers\TJSL\Anggaran;

use App\Domain\TJSL\LogHistory\Models\LogHistoryTjsl;
use App\Domain\TJSL\LogHistory\Traits\LogHistoryTjslTraits;
use App\Domain\TJSL\MasterData\Models\StatusTJSL;
use App\Domain\TJSL\MasterData\Models\Tema;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Domain\TJSL\MasterData\Models\AnggaranDetailTjsl as AnggaranDetail;
use App\Domain\TJSL\MasterData\Models\AnggaranTjsl as Anggaran;
use App\Domain\TJSL\MasterData\Models\AssessmentTJSL;
use Carbon\Carbon;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use App\Domain\TJSL\MasterData\Models\MemoPayung; // <-- add

class IndexController extends Controller
{
    use LogHistoryTjslTraits;

    public function index()
    {
        // Check if any exist data on current year
        $currentYear = date('Y');
        $anggaranExists = Anggaran::where('tahun', $currentYear)->exists();

        // Logic to display the Anggaran index page
        return Inertia::render('TJSL/MasterData/Anggaran/Index', [
            'title' => 'Anggaran',
            'anggaranExists' => $anggaranExists,
        ]);
    }

    public function indexViewOnly()
    {
        // Check if any exist data on current year
        $currentYear = date('Y');
        $anggaranExists = Anggaran::where('tahun', $currentYear)->exists();

        // Logic to display the Anggaran index page
        return Inertia::render('TJSL/Anggaran/Index', [
            'title' => 'Anggaran',
            'anggaranExists' => $anggaranExists,
        ]);
    }

    public function list(Request $request)
    {
        $query = Anggaran::query()
            ->leftJoin('status_tjsl as st', 'st.id', '=', 'anggaran_tjsl.status_id')
            ->select(
                'anggaran_tjsl.id',
                'tahun',
                'total_alokasi',
                'total_komitmen',
                'total_realisasi',
                'total_sisa_anggaran',
                'st.status',
            );


        if ($request->has('search') && !empty($request->input("search"))) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('tahun', 'like', '%' . $search . '%')
                    ->orWhere('st.status', 'like', '%' . $search . '%')
                    ->orWhere('total_alokasi', 'like', '%' . $search . '%')
                    ->orWhere('total_realisasi', 'like', '%' . $search . '%')
                    ->orWhere('total_sisa_anggaran', 'like', '%' . $search . '%');
            });
        }


        // Filter by year if provided
        if ($request->has('year') && !empty($request->input('year'))) {
            $query->where('tahun', $request->input('year'));
        }
        if ($request->has('status') && !empty($request->input('status'))) {
            $query->where('st.status', $request->input('status'));
        }

        // Sort by request if exist
        if ($request->has('sortColumn') && !empty($request->input('sortColumn'))) {
            $query->orderBy($request->input('sortColumn'), $request->input("sortOrder"));
        } else {
            $query->orderBy('anggaran_tjsl.updated_at', "DESC");
        }

        // Modify data in column if null / empty shows '-'

        $data = $query->paginate($request->get('per_page', 10));

        $data->getCollection()->transform(function ($item) {
            return [
                'id' => $item->id,
                'tahun' => $item->tahun,
                'total_alokasi' => $item->total_alokasi == 0 ? '-' : $item->total_alokasi,
                'total_komitmen' => $item->total_komitmen == 0 ? '-' : $item->total_komitmen,
                'total_realisasi' => $item->total_realisasi == 0 ? '-' : $item->total_realisasi,
                'total_sisa_anggaran' => $item->total_sisa_anggaran == 0 ? '-' : $item->total_sisa_anggaran,
                'status' => $item->status,
                'created_at' => Carbon::parse($item->created_at)->format('d-m-Y H:i:s'),
                'updated_at' => Carbon::parse($item->updated_at)->format('d-m-Y H:i:s'),
            ];
        });

        return [
            'data' => $data
        ];
    }

    public function listViewOnly(Request $request)
    {
        $query = Anggaran::query()
            ->leftJoin('status_tjsl as st', 'st.id', '=', 'anggaran_tjsl.status_id')
            ->select(
                'anggaran_tjsl.id',
                'tahun',
                'total_alokasi',
                'total_komitmen',
                'total_realisasi',
                'total_sisa_anggaran',
                'st.status',
            );


        if ($request->has('search') && !empty($request->input("search"))) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('tahun', 'like', '%' . $search . '%')
                    ->orWhere('st.status', 'like', '%' . $search . '%')
                    ->orWhere('total_alokasi', 'like', '%' . $search . '%')
                    ->orWhere('total_realisasi', 'like', '%' . $search . '%')
                    ->orWhere('total_sisa_anggaran', 'like', '%' . $search . '%');
            });
        }


        // Filter by year if provided
        if ($request->has('year') && !empty($request->input('year'))) {
            $query->where('tahun', $request->input('year'));
        }
        if ($request->has('status') && !empty($request->input('status'))) {
            $query->where('st.status', $request->input('status'));
        }

        // Sort by request if exist
        if ($request->has('sortColumn') && !empty($request->input('sortColumn'))) {
            $query->orderBy($request->input('sortColumn'), $request->input("sortOrder"));
        } else {
            $query->orderBy('anggaran_tjsl.updated_at', "DESC");
        }

        // Modify data in column if null / empty shows '-'

        $data = $query->paginate($request->get('per_page', 10));

        $data->getCollection()->transform(function ($item) {
            return [
                'id' => $item->id,
                'tahun' => $item->tahun,
                'total_alokasi' => $item->total_alokasi == 0 ? '-' : $item->total_alokasi,
                'total_komitmen' => $item->total_komitmen == 0 ? '-' : $item->total_komitmen,
                'total_realisasi' => $item->total_realisasi == 0 ? '-' : $item->total_realisasi,
                'total_sisa_anggaran' => $item->total_sisa_anggaran == 0 ? '-' : $item->total_sisa_anggaran,
                'status' => $item->status,
                'created_at' => Carbon::parse($item->created_at)->format('d-m-Y H:i:s'),
                'updated_at' => Carbon::parse($item->updated_at)->format('d-m-Y H:i:s'),
            ];
        });

        return [
            'data' => $data
        ];
    }

    public function detail($id)
    {
        $anggaran = Anggaran::with(['anggaranDetails.tema', 'status'])->find($id);

        if (!$anggaran) {
            return redirect()->route('tjsl.anggaran.index')->with('error', 'Data not found!');
        }

        // check if anggaran can be deleted by checking on assessment_tjsl is exist on current year by getting 'tahun' from proposal
        $currentYear = date('Y');
        $canDelete = AssessmentTJSL::whereHas('proposal', function ($query) use ($currentYear) {
            $query->where('tahun', $currentYear);
        })->exists();

        return Inertia::render('TJSL/MasterData/Anggaran/Detail', [
            'title' => 'Detail Anggaran',
            'details' => $anggaran,
            'anggaranDetails' => $anggaran->anggaranDetails,
            'canDelete' => !$canDelete, // if assessment_tjsl exist on current year, then cannot delete
        ]);
    }

    public function detailViewOnly($id)
    {
        $anggaran = Anggaran::with(['anggaranDetails.tema', 'status'])->find($id);

        if (!$anggaran) {
            return redirect()->route('tjsl.anggaran.index')->with('error', 'Data not found!');
        }

        // check if anggaran can be deleted by checking on assessment_tjsl is exist on current year by getting 'tahun' from proposal
        $currentYear = date('Y');
        $canDelete = AssessmentTJSL::whereHas('proposal', function ($query) use ($currentYear) {
            $query->where('tahun', $currentYear);
        })->exists();

        return Inertia::render('TJSL/Anggaran/Detail', [
            'title' => 'Detail Anggaran',
            'details' => $anggaran,
            'anggaranDetails' => $anggaran->anggaranDetails,
            'canDelete' => !$canDelete, // if assessment_tjsl exist on current year, then cannot delete
        ]);
    }

    public function create()
    {
        // Get data tema tjsl where status is aktif
        $listSektor = Tema::whereHas('status', function ($q) {
            $q->where('status', 'Aktif');
        })->get(['tema as label', 'id']);

        // <-- add: get expected total anggaran from memo payung for current year
        $expectedAnggaranProgram = MemoPayung::where('tahun', date('Y'))
            ->orderByDesc('id')
            ->value('anggaran_program_tjsl') ?? 0;

        // Logic to show the form for creating a new Anggaran
        return Inertia::render('TJSL/MasterData/Anggaran/Create', [
            'sektorList' => $listSektor,
            'anggaranProgramTjsl' => (int) $expectedAnggaranProgram, // <-- add
        ]);
    }

    public function store(Request $request)
    {
        $status = $request->input('status'); // Default to 'Aktif' if not provided

        if ($status == 2):
            $validated = $request->validate([
                'form.tahun' => 'required|integer|min:2000|max:' . (date('Y') + 10),
                'alokasi' => 'required|array|min:1',
            ]);
        else :
            $validated = $request->validate([
                'form.tahun' => 'required|integer|min:2000|max:' . (date('Y') + 10),
                'alokasi' => 'required|array|min:1',
                'alokasi.*.label' => 'required|string',
                'alokasi.*.id' => 'required|integer',
                'alokasi.*.alokasi' => 'required|integer|min:1',
            ]);
        endif;

        $tahun = $validated['form']['tahun'];
        $alokasi = collect($validated['alokasi']);

        // pastikan semua tema aktif ada di payload
        $activeTemaIds = Tema::whereHas('status', function ($q) {
            $q->where('status', 'Aktif');
        })->pluck('id')->toArray();

        $providedIds = $alokasi->pluck('id')->unique()->values()->toArray();
        $missing = array_diff($activeTemaIds, $providedIds);

        if (!empty($missing)) {
            return back()
                ->with(['error' => 'Semua sektor aktif harus diisi.']);
        }

        // Get current user
        $curUser = auth()->user();

        // Get status ID based on the provided status
        $statusTjsl = StatusTJSL::where('id', $status)->first();

        //Insert data use Try and Catch
        try {
            DB::beginTransaction();

            // Insert Anggaran
            $totalAlokasi = $alokasi->sum('alokasi');

            $anggaran = Anggaran::create([
                'tahun' => $tahun,
                'total_alokasi' => $totalAlokasi,
                'total_komitmen' => 0,
                'total_realisasi' => 0,
                'total_sisa_anggaran' => $totalAlokasi, // initial total sisa anggaran is the same as total alokasi
                'status_id' => $status,
            ]);

            // Insert Log History
            $this->saveLog('anggaran_tjsl', $anggaran->id, "create new record status : " . $statusTjsl->status, $curUser->id);

            // Insert Alokasi
            foreach ($alokasi as $item) {
                AnggaranDetail::create([
                    'anggaran_tjsl_id' => $anggaran->id,
                    'tema_id' => $item['id'],
                    'alokasi' => $item['alokasi'],
                    'alokasi_persen' => $item['alokasi'] / $totalAlokasi * 100,
                    'komitmen' => 0,
                    'komitmen_persen' => 0,
                    'realisasi' => 0,
                    'realisasi_persen' => 0,
                    'sisa_anggaran_komitmen' => $item['alokasi'], // temp
                    'sisa_anggaran_komitmen_persen' => 100,
                    'sisa_anggaran_realisasi' => $item['alokasi'], // temp
                    'sisa_anggaran_realisasi_persen' => 100,
                    'sisa_anggaran_alokasi' => $item['alokasi'],   // kept for backward usage
                    'created_by' => $curUser->id,
                    'updated_by' => $curUser->id,
                    'created_at' => Carbon::now(),
                    'updated_at' => Carbon::now(),
                ]);
            }

            DB::commit();

            return redirect()->route('tjsl.anggaran.index')->with('success', 'Data saved successfully!!');
        } catch (\Exception $e) {
            DB::rollBack();
            Log::error('Error create Anggaran : ' . $e->getMessage());
            return redirect()->route("tjsl.anggaran.index")->with('error', 'Something went wrong!');
        }
    }

    public function delete($id)
    {

        $anggaran = Anggaran::find($id);

        $user = Auth::user();

        try {
            if (!$anggaran) {
                return response()->json(['success' => false, 'message' => 'Data not found!'], 404);
            }
            // Soft delete (set deleted_at)
            $anggaran->deleted_at = Carbon::now();
            $anggaran->updated_by = $user ? $user->id : null;
            $anggaran->save();

            // Delete all related AnggaranDetail records
            $anggaran->anggaranDetails()->delete();

            $this->saveLog(
                'anggaran_tjsl',
                $id,
                'delete record',
                $user ? $user->id : null
            );

            return response()->json(['success' => true, 'message' => 'Data berhasil dihapus.']);
        } catch (\Throwable $th) {
            Log::error('Error deleting anggaran: ' . $th->getMessage());
            return response()->json([
                'success' => false,
                'message' => 'Failed to delete data.',
                'error' => $th->getMessage()
            ], 500);
        }
    }

    public function getHistoryLogs($id)
    {
        $query = LogHistoryTjsl::select('history_changes_log_tjsl.id', 'users.name as name', 'history_changes_log_tjsl.created_at', 'history_changes_log_tjsl.actions', 'history_changes_log_tjsl.modules')
            ->leftJoin('users', 'users.id', '=', 'history_changes_log_tjsl.created_by')
            ->where('ids_primary_module', $id)
            ->where('modules', 'anggaran_tjsl')
            ->orderBy('history_changes_log_tjsl.created_at', 'DESC')
            ->get();

        return [
            'data' => $query
        ];
    }

    public function edit($id)
    {
        $anggaran = Anggaran::with(['anggaranDetails.tema', 'status'])->find($id);

        if (!$anggaran) {
            return redirect()->route('tjsl.anggaran.index')->with('error', 'Data not found!');
        }

        // Get data tema tjsl where status is aktif
        $listSektor = Tema::whereHas('status', function ($q) {
            $q->where('status', 'Aktif');
        })->get(['tema as label', 'id']);

        // Logic to show the form for editing an existing Anggaran
        return Inertia::render('TJSL/MasterData/Anggaran/Edit', [
            'title' => 'Edit Anggaran',
            'anggaran' => $anggaran,
            'sektorList' => $listSektor,
        ]);
    }

    // NEW: update method
    public function update(Request $request)
    {
        $validated = $request->validate([
            'id' => 'required|integer|exists:anggaran_tjsl,id',
            'form.tahun' => 'required|integer|min:2000|max:' . (date('Y') + 10),
            'status' => 'required|integer|exists:status_tjsl,id',
            'alokasi' => 'required|array|min:1',
            'alokasi.*.id' => 'required|integer|exists:tema_tjsl,id',
            'alokasi.*.label' => 'required|string',
            'alokasi.*.alokasi' => 'required|integer|min:1',
            'alokasi.*.sisa' => 'sometimes|integer|min:0', // <-- accept remaining nominal
        ]);

        $id = $validated['id'];
        $tahun = $validated['form']['tahun'];
        $statusId = $request->input('status');
        $curUser = auth()->user();
        $anggaran = Anggaran::findOrFail($id);

        if (!$anggaran) {
            return redirect()->route('tjsl.anggaran.index')->with('error', 'Data not found!');
        }

        $alokasiPayload = collect($validated['alokasi']);

        // Add a validation to check if theres a missing tema from already existing anggaran details
        // Than check it on assessment_tjsl if the tema is being used
        // the tema must be activated
        $activeTemaIds = $anggaran->anggaranDetails()
            ->pluck('tema_id')
            ->toArray();

        $providedIds = $alokasiPayload->pluck('id')->unique()->values()->toArray();

        $missing = array_diff($activeTemaIds, $providedIds);

        if (!empty($missing)) {
            $usedTema = AssessmentTJSL::where('tahun_penyaluran', $tahun)->whereIn('tema_id', $missing)->exists();

            // Show what tema name is missing
            $missingTemaNames = Tema::whereIn('id', $missing)->pluck('tema')->implode(', ');

            if ($usedTema) {
                return back()
                    ->with(['error' => 'Tema (' . $missingTemaNames . ') tidak dapat di non-aktifkan karena sudah digunakan pada assessment tahun ini.']);
            }
        }


        DB::beginTransaction();

        try {

            $totalAlokasi = $alokasiPayload->sum('alokasi');
            $totalSisa = $alokasiPayload->sum(fn($item) => $item['sisa'] ?? $item['alokasi']);

            // Update Anggaran
            $anggaran->update([
                'tahun' => $tahun,
                'total_alokasi' => $totalAlokasi,
                'total_sisa_anggaran' => $totalSisa,
                'status_id' => $statusId,
                'updated_by' => $curUser->id,
                'updated_at' => Carbon::now(),
            ]);

            // Update or create AnggaranDetail
            foreach ($alokasiPayload as $item) {

                // Check if data exist, than update it
                $anggaranDetail = AnggaranDetail::where('anggaran_tjsl_id', $id)
                    ->where('tema_id', $item['id'])
                    ->first();

                if ($anggaranDetail) {
                    $anggaranDetail->update([
                        'alokasi' => $item['alokasi'],
                        'alokasi_persen' => $item['alokasi'] / $totalAlokasi * 100,
                        'komitmen' => $anggaranDetail->komitmen ?? 0,
                        'komitmen_persen' => ($anggaranDetail->komitmen / $item['alokasi'] * 100) ?? 0,
                        'sisa_anggaran_alokasi' => $item['sisa'] ?? $item['alokasi'],
                        'sisa_anggaran_komitmen' => $item['alokasi'] - $anggaranDetail->komitmen,
                        'sisa_anggaran_realisasi' => $item['alokasi'] - $anggaranDetail->realisasi,
                        'sisa_anggaran_komitmen_persen' => ($item['alokasi'] - $anggaranDetail->komitmen) / $item['alokasi'] * 100,
                        'sisa_anggaran_realisasi_persen' => ($item['alokasi'] - $anggaranDetail->realisasi) / $item['alokasi'] * 100,
                        'updated_by' => $curUser->id,
                        'updated_at' => Carbon::now(),
                    ]);
                } else {
                    // If not exist, create new AnggaranDetail
                    AnggaranDetail::create([
                        'anggaran_tjsl_id' => $id,
                        'tema_id' => $item['id'],
                        'alokasi' => $item['alokasi'],
                        'alokasi_persen' => $item['alokasi'] / $totalAlokasi * 100,
                        'sisa_anggaran_alokasi' => $item['sisa'] ?? $item['alokasi'],
                        'sisa_anggaran_komitmen' => $item['alokasi'],
                        'sisa_anggaran_komitmen_persen' => 100,
                        'sisa_anggaran_realisasi' => $item['alokasi'],
                        'sisa_anggaran_realisasi_persen' => 100,
                        'created_by' => $curUser->id,
                        'updated_by' => $curUser->id,
                        'created_at' => Carbon::now(),
                        'updated_at' => Carbon::now(),
                    ]);
                };
            }

            DB::commit();

            // Insert Log History
            $this->saveLog('anggaran_tjsl', $anggaran->id, "Update anggaran", $curUser->id);

            return redirect()->route('tjsl.anggaran.index')->with('success', 'Data updated successfully!');
        } catch (\Throwable $e) {
            DB::rollBack();

            Log::error('Error update Anggaran: ' . $e->getMessage());
            return redirect()->back()->with('error', 'Failed to update data.');
        }
    }
}
