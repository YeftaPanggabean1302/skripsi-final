<?php

namespace App\Http\Controllers\TJSL\MasterData\SeettingParameter\Partai;

use App\Domain\TJSL\LogHistory\Traits\LogHistoryTjslTraits;
use App\Domain\TJSL\MasterData\Models\MemoPayung;
use App\Domain\TJSL\MasterData\Models\PartaiTJSL;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class IndexController extends Controller
{
    use LogHistoryTjslTraits;
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        return Inertia::render('TJSL/MasterData/SettingParameter/Partai/Index');
    }

    public function list(Request $request)
    {
        $query = PartaiTJSL::query()
            ->select(
                'partai_tjsl.id',
                'partai_tjsl.nama',
            );

        // Filter by search term if provided
        if ($request->has('search') && !empty($request->input("search"))) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('partai_tjsl.nama', 'like', "%$search%");
            });
        }

        // Sort by request if exist
        if ($request->has('sortColumn') && !empty($request->input('sortColumn'))) :
            $query->orderBy($request->input('sortColumn'), $request->input("sortOrder"));
        else :
            $query->orderBy('partai_tjsl.updated_at', "DESC");
        endif;

        $data = $query->paginate($request->get('per_page', 10));

        // Add index number to each item
        $data->getCollection()->transform(function ($item, $key) use ($data) {
            $item->index = $data->firstItem() + $key;
            return $item;
        });

        return [
            'data' => $data
        ];
    }

    /**
     * Show the form for creating a new resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function create()
    {
        return Inertia::render('TJSL/MasterData/SettingParameter/Partai/Create');
    }

    /**
     * Store a newly created resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\RedirectResponse
     */
    public function store(Request $request)
    {
        $request->validate([
            'form.nama_partai' => 'required|string|max:255',
        ]);

        DB::beginTransaction();
        try {
            PartaiTJSL::create([
                'nama' => $request->input('form.nama_partai'),
            ]);
            DB::commit();
            return redirect()->route('tjsl.setting-parameter.partai.index')->with('success', 'Partai berhasil ditambahkan.');
        } catch (\Exception $e) {
            DB::rollBack();
            return redirect()->back()->withErrors(['error' => 'Gagal menambahkan partai: ' . $e->getMessage()]);
        }
    }

    /**
     * Display the specified resource.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function detail($id)
    {
        if (empty($id)) :
            return redirect()->route("tjsl.setting-parameter.partai.index");
        endif;

        // Get Detail PUMK
        $details = PartaiTJSL::where("partai_tjsl.id", $id)
            ->select(
                'partai_tjsl.id',
                'partai_tjsl.nama'
            )
            ->first();

        if (empty($details)) :
            return redirect()->route("tjsl.setting-parameter.partai.index");
        endif;

        // Create logs
        $this->auditCustomLog(PartaiTJSL::class, "Open Detail Tab", $id);

        return Inertia::render("TJSL/MasterData/SettingParameter/Partai/Detail", [
            "details" => $details
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function edit($id)
    {
        if (empty($id)) :
            return redirect()->route("setting-parameter.partai.index");
        endif;

        // Get Detail Partai
        $details = PartaiTJSL::where("partai_tjsl.id", $id)
            ->select(
                'partai_tjsl.id',
                'partai_tjsl.nama'
            )
            ->first();

        if (empty($details)) :
            return redirect()->route("setting-parameter.partai.index");
        endif;

        // Create logs
        $this->auditCustomLog(PartaiTJSL::class, "Open Edit Partai", $id);

        return Inertia::render("TJSL/MasterData/SettingParameter/Partai/Edit", [
            "details" => $details
        ]);
    }

    /**
     * Update the specified resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\RedirectResponse
     */
    public function update(Request $request)
    {
        $messages = [
            'form.id.required' => 'ID partai wajib diisi.',
            'form.id.exists' => 'ID partai tidak ditemukan.',
            'form.nama.required' => 'Nama partai wajib diisi.',
            'form.nama.string' => 'Nama partai harus berupa teks.',
            'form.nama.max' => 'Nama partai maksimal 255 karakter.',
        ];

        $request->validate([
            'form.id' => 'required|exists:partai_tjsl,id',
            'form.nama' => 'required|string|max:255',
        ], $messages);

        DB::beginTransaction();
        try {
            $partai = PartaiTJSL::findOrFail($request->input('form.id'));
            $partai->nama = $request->input('form.nama');
            $partai->save();
            
            DB::commit();
            return redirect()->route('tjsl.setting-parameter.partai.index')->with('success', 'Partai berhasil diperbarui.');
        } catch (\Exception $e) {
            DB::rollBack();
            return redirect()->back()->withErrors(['error' => 'Gagal memperbarui partai: ' . $e->getMessage()]);
        }
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function destroy($id)
    {
        if (empty($id)) :
            return redirect()->route("tjsl.setting-parameter.partai.index");
        endif;

        DB::beginTransaction();
        try {
            $partai = PartaiTJSL::findOrFail($id);
            $partai->delete();
            DB::commit();
            return redirect()->route('tjsl.setting-parameter.partai.index')->with('success', 'Partai berhasil dihapus.');
        } catch (\Exception $e) {
            DB::rollBack();
            return redirect()->back()->withErrors(['error' => 'Gagal menghapus partai: ' . $e->getMessage()]);
        }
    }
}
