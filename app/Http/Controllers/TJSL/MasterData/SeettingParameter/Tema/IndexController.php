<?php

namespace App\Http\Controllers\TJSL\MasterData\SeettingParameter\Tema;

use App\Domain\TJSL\LogHistory\Traits\LogHistoryTjslTraits;
use App\Domain\TJSL\MasterData\Models\StatusTJSL;
use App\Domain\TJSL\MasterData\Models\Tema;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;

class IndexController extends Controller
{
    use LogHistoryTjslTraits;
    public function index()
    {
        return Inertia::render('TJSL/MasterData/SettingParameter/Tema/Index');
    }

    public function list(Request $request)
    {
        $query = Tema::leftJoin('status_tjsl as st', 'tema_tjsl.status_id', '=', 'st.id')
            ->select(
                'tema_tjsl.id',
                'tema_tjsl.tema',
                'st.status as status'
            );

        // Filter by status if provided
        if ($request->has('status') && !empty($request->input('status'))) {
            $query->where('st.status', $request->input('status'));
        }

        // Filter by search term if provided
        if ($request->has('search') && !empty($request->input("search"))) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('tema_tjsl.tema', 'like', "%$search%");
            });
        }

        // Sort by request if exist
        if ($request->has('sortColumn') && !empty($request->input('sortColumn'))) :
            $query->orderBy($request->input('sortColumn'), $request->input("sortOrder"));
        else :
            $query->orderBy('tema_tjsl.updated_at', "DESC");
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

    public function create()
    {
        return Inertia::render('TJSL/MasterData/SettingParameter/Tema/Create');
    }

    public function store(Request $request)
    {
        $request->validate([
            'form.nama_tema' => 'required|string|max:255',
        ]);

        $status = StatusTJSL::where('status', 'Aktif')->first();
    
        DB::beginTransaction();
        try {
            Tema::create([
                'tema' => $request->input('form.nama_tema'),
                'created_by' => auth()->user()->id ?? null,
                'updated_by' => auth()->user()->id ?? null,
                'status_id' => $status->id ?? null,
            ]);
            DB::commit();
            return redirect()->route('tjsl.setting-parameter.tema.index')->with('success', 'Data saved successfully!!');
        } catch (\Exception $e) {
            DB::rollBack();
            Log::error('Error Create Tema: ' . $e->getMessage());
            return redirect()->back()->withErrors(['error' => 'Something went wrong!']);
        }
    }

    public function detail($id)
    {
        if (empty($id)) {
            return redirect()->route("tjsl.setting-parameter.tema.index");
        }

        // Get Detail Tema
        $details = Tema::where("tema_tjsl.id", $id)
            ->leftJoin('status_tjsl as st', 'tema_tjsl.status_id', '=', 'st.id')
            ->select(
                'tema_tjsl.id',
                'tema_tjsl.tema',
                'st.status as status'
            )
            ->first();

        if ($details->proposal()->count() > 0) {
            $disableButtonDelete = true;
        }

        if (empty($details)) {
            return redirect()->route("tjsl.setting-parameter.tema.index");
        }

        // Create logs
        $this->auditCustomLog(Tema::class, "Open Detail Tema", $id);

        return Inertia::render("TJSL/MasterData/SettingParameter/Tema/Detail", [
            "details" => $details,
            "disableButtonDelete" => $disableButtonDelete ?? false
        ]);
    }

    public function edit($id)
    {
        if (empty($id)) {
            return redirect()->route("tjsl.setting-parameter.tema.index");
        }

        // Get Detail Tema
        $details = Tema::where("tema_tjsl.id", $id)
            ->leftJoin('status_tjsl as st', 'tema_tjsl.status_id', '=', 'st.id')
            ->select(
            'tema_tjsl.id',
            'tema_tjsl.tema as nama',
            'st.status as status'
            )
            ->first();

        if (empty($details)) {
            return redirect()->route("tjsl.setting-parameter.tema.index");
        }

        // Create logs
        $this->auditCustomLog(Tema::class, "Open Edit Tema", $id);

        return Inertia::render("TJSL/MasterData/SettingParameter/Tema/Edit", [
            "details" => $details
        ]);
    }

    public function update(Request $request)
    {
        $messages = [
            'form.id.required' => 'ID tema wajib diisi.',
            'form.id.exists' => 'ID tema tidak ditemukan.',
            'form.nama.required' => 'Nama tema wajib diisi.',
            'form.nama.string' => 'Nama tema harus berupa teks.',
            'form.nama.max' => 'Nama tema maksimal 255 karakter.',
        ];

        $request->validate([
            'form.id' => 'required|exists:tema_tjsl,id',
            'form.nama' => 'required|string|max:255',
        ], $messages);

        $status = StatusTJSL::where('status', $request->input('form.status'))->first();

        DB::beginTransaction();
        try {
            $tema = Tema::findOrFail($request->input('form.id'));
            $tema->tema = $request->input('form.nama');
            $tema->updated_by = auth()->user()->id ?? null;
            $tema->status_id = $status ? $status->id : null;
            $tema->save();
            DB::commit();
            return redirect()->route('tjsl.setting-parameter.tema.index')->with('success', 'Data updated successfully!!');
        } catch (\Exception $e) {
            DB::rollBack();
            Log::error('Error Update Tema: ' . $e->getMessage());
            return redirect()->back()->withErrors(['error' => 'Something went wrong!']);
        }
    }

    public function destroy($id)
    {
        if (empty($id)) {
            return redirect()->route("tjsl.setting-parameter.tema.index");
        }

        DB::beginTransaction();
        try {
            $tema = Tema::findOrFail($id);
            $tema->delete();
            DB::commit();
            return redirect()->route('tjsl.setting-parameter.tema.index')->with('success', 'Tema berhasil dihapus.');
        } catch (\Exception $e) {
            DB::rollBack();
            return redirect()->back()->withErrors(['error' => $e->getMessage()]);
        }
    }
}
