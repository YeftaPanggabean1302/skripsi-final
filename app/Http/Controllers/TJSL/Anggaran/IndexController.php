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
                'sisa_anggaran',
                'st.status',
            );


        if ($request->has('search') && !empty($request->input("search"))) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('proposal.tahun', 'like', '%' . $search . '%')
                    ->orWhere('st.status', 'like', '%' . $search . '%')
                    ->orWhere('total_alokasi', 'like', '%' . $search . '%')
                    ->orWhere('total_realisasi', 'like', '%' . $search . '%')
                    ->orWhere('sisa_anggaran', 'like', '%' . $search . '%');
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
                'sisa_anggaran' => $item->sisa_anggaran == 0 ? '-' : $item->sisa_anggaran,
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
        $validated = $request->validate([
            'form.tahun' => 'required|integer|min:2000|max:' . (date('Y') + 10),
            'alokasi' => 'required|array|min:1',
            'alokasi.*.label' => 'required|string',
            'alokasi.*.id' => 'required|integer',
            'alokasi.*.alokasi' => 'required|integer|min:1',
        ]);

        $tahun = $validated['form']['tahun'];
        $alokasi = collect($validated['alokasi']);
        $status = $request->input('status'); // Default to 'Aktif' if not provided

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
                'sisa_anggaran' => $totalAlokasi,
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
                    'alokasi_persen' => $totalAlokasi > 0 ? ($item['alokasi'] / $totalAlokasi) * 100 : 0, // Calculate percentage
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
        $query = LogHistoryTjsl::where('ids_primary_module', $id)->where("modules", "anggaran_tjsl")->orderBy("created_at", "DESC")->get();

        return [
            'data' => $query
        ];
    }
}
