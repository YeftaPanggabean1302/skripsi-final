<?php

namespace App\Http\Controllers\TJSL\MasterData\SeettingParameter\Partai;

use App\Domain\TJSL\LogHistory\Traits\LogHistoryTjslTraits;
use App\Domain\TJSL\MasterData\Models\MemoPayung;
use App\Domain\TJSL\MasterData\Models\PartaiTJSL;
use App\Domain\TJSL\MasterData\Models\StatusTJSL;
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
        return Inertia::render('TJSL/MasterData/SettingParameter/Partai/Index');
    }

    public function list(Request $request)
    {
        $query = PartaiTJSL::leftJoin('status_tjsl as st', 'partai_tjsl.status_id', '=', 'st.id')
            ->select(
                'partai_tjsl.id',
                'partai_tjsl.nama',
                'st.status as status'
            );

        // Filter by search term if provided
        if ($request->has('search') && !empty($request->input("search"))) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('partai_tjsl.nama', 'like', "%$search%");
            });
        }

         if ($request->has('status') && !empty($request->input('status'))) {
            $query->where('st.status', $request->input('status'));
        }

        // Sort by request if exist
        if ($request->has('sortColumn') && !empty($request->input('sortColumn'))) :
            $query->orderBy($request->input('sortColumn'), $request->input("sortOrder"));
        else :
            $query->orderBy('partai_tjsl.updated_at', "DESC");
        endif;

        $data = $query->paginate($request->get('per_page', 10));

        // Add index number to each item
        $items = collect($data->items())->map(function ($item, $key) use ($data) {
            $item->index = $data->firstItem() + $key;
            return $item;
        });
        $data->setCollection($items);

        return [
            'data' => $data
        ];
    }

    public function create()
    {
        return Inertia::render('TJSL/MasterData/SettingParameter/Partai/Create');
    }

    public function store(Request $request)
    {
        $request->validate([
            'form.nama_partai' => 'required|string|max:255',
        ]);

        $status = StatusTJSL::where('status', 'Aktif')->first();

        DB::beginTransaction();
        try {
            PartaiTJSL::create([
                'nama' => $request->input('form.nama_partai'),
                'created_by' => auth()->user()->id ?? null,
                'updated_by' => auth()->user()->id ?? null,
                'status_id' => $status->id, // Assuming 1 is the ID for 'Aktif' status
            ]);
            DB::commit();
            return redirect()->route('tjsl.setting-parameter.partai.index')->with('success', 'Data saved successfully!!');
        } catch (\Exception $e) {
            DB::rollBack();
            Log::error('Error create partai: ' . $e->getMessage());
            return redirect()->back()->withErrors(['error' => 'Something went wrong!']);
        }
    }

    public function detail($id)
    {
        if (empty($id)) :
            return redirect()->route("tjsl.setting-parameter.partai.index");
        endif;

        $details = PartaiTJSL::where("partai_tjsl.id", $id)
            ->leftJoin('status_tjsl as st', 'partai_tjsl.status_id', '=', 'st.id')
            ->with('stakeholders')
            ->select(
                'partai_tjsl.id',
                'partai_tjsl.nama',
                'st.status as status'
            )
            ->first();

        if ($details->stakeholders()->count() > 0) {
            $disableButtonDelete = true;
        }

        if (empty($details)) :
            return redirect()->route("tjsl.setting-parameter.partai.index");
        endif;

        // Create logs
        $this->auditCustomLog(PartaiTJSL::class, "Open Detail Tab", $id);

        return Inertia::render("TJSL/MasterData/SettingParameter/Partai/Detail", [
            "details" => $details,
            "disableButtonDelete" => $disableButtonDelete ?? false
        ]);
    }

    public function edit($id)
    {
        if (empty($id)) :
            return redirect()->route("setting-parameter.partai.index");
        endif;

        // Get Detail Partai
        $details = PartaiTJSL::where("partai_tjsl.id", $id)
            ->leftJoin('status_tjsl as st', 'partai_tjsl.status_id', '=', 'st.id')
            ->select(
                'partai_tjsl.id',
                'partai_tjsl.nama',
                'st.status as status'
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

        $status = StatusTJSL::where('status', $request->input('form.status'))->first();

        DB::beginTransaction();
        try {
            $partai = PartaiTJSL::findOrFail($request->input('form.id'));
            $partai->nama = $request->input('form.nama');
            $partai->updated_by = auth()->user()->id ?? null;
            $partai->status_id = $status->id; // Assuming status is valid and exists
            $partai->save();

            DB::commit();
            return redirect()->route('tjsl.setting-parameter.partai.index')->with('success', 'Data updated successfully!!');
        } catch (\Exception $e) {
            DB::rollBack();
            Log::error('Error update partai: ' . $e->getMessage());
            return redirect()->back()->withErrors(['error' => 'Something went wrong!']);
        }
    }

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
