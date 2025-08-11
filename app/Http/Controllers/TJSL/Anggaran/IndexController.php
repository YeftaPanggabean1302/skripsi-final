<?php

namespace App\Http\Controllers\TJSL\Anggaran;

use App\Domain\TJSL\MasterData\Models\StatusTJSL;
use App\Domain\TJSL\MasterData\Models\Tema;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Domain\TJSL\MasterData\Models\AnggaranDetailTjsl as AnggaranDetail;
use App\Domain\TJSL\MasterData\Models\AnggaranTjsl as Anggaran;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;

class IndexController extends Controller
{

    public function index()
    {
        // Logic to display the Anggaran index page
        return Inertia::render('TJSL/MasterData/Anggaran/Index', [
            'title' => 'Anggaran',
            'description' => 'Halaman untuk mengelola anggaran',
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

        $data = $query->paginate($request->get('per_page', 10));

        return [
            'data' => $data
        ];
    }

    public function detail()
    {
        // Logic to display the detail of Anggaran
        return Inertia::render('TJSL/MasterData/Anggaran/Detail', [
            'title' => 'Detail Anggaran',
        ]);

    }

    public function create()
    {
        // Get data tema tjsl where status is aktif
        $listSektor = Tema::whereHas('status', function ($q) {
            $q->where('status', 'Aktif');
        })->get(['tema as label', 'id']);

        // Logic to show the form for creating a new Anggaran
        return Inertia::render('TJSL/MasterData/Anggaran/Create', [
            'sektorList' => $listSektor,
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

        //Insert data use Try and Catch
        try {
            DB::beginTransaction();

            // Insert Anggaran
            $anggaran = Anggaran::create([
                'tahun' => $tahun,
                'status_id' => $status,
            ]);

            // Insert Alokasi
            foreach ($alokasi as $item) {
                AnggaranDetail::create([
                    'anggaran_tjsl_id' => $anggaran->id,
                    'tema_id' => $item['id'],
                    'alokasi' => $item['alokasi'],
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
}
