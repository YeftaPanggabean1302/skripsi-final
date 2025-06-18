<?php

namespace App\Http\Controllers\TJSL\MasterData\SeettingParameter\StakeholderType;

use App\Domain\TJSL\LogHistory\Traits\LogHistoryTjslTraits;
use App\Domain\TJSL\MasterData\Models\JenisStakeholder;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class IndexController extends Controller
{
    use LogHistoryTjslTraits;

    public function index()
    {
        return Inertia::render('TJSL/MasterData/SettingParameter/StakeholderType/Index');
    }

    public function list(Request $request)
    {
        $query = JenisStakeholder::query()
            ->select(
                'jenis_stakeholder_tjsl.id',
                'jenis_stakeholder_tjsl.nama',
            );

        // Filter by search term if provided
        if ($request->has('search') && !empty($request->input("search"))) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('jenis_stakeholder_tjsl.nama', 'like', "%$search%");
            });
        }

        // Sort by request if exist
        if ($request->has('sortColumn') && !empty($request->input('sortColumn'))) :
            $query->orderBy($request->input('sortColumn'), $request->input("sortOrder"));
        else :
            $query->orderBy('jenis_stakeholder_tjsl.updated_at', "DESC");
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
        return Inertia::render('TJSL/MasterData/SettingParameter/StakeholderType/Create');
    }

    public function store(Request $request)
    {
        $request->validate([
            'form.jenis_stakeholder' => 'required|string|max:255',
        ]);

        DB::beginTransaction();
        try {
            JenisStakeholder::create([
                'nama' => $request->input('form.jenis_stakeholder'),
                'created_by' => auth()->user()->id ?? null,
                'updated_by' => auth()->user()->id ?? null,
            ]);
            DB::commit();
            return redirect()->route('tjsl.setting-parameter.stakeholder-type.index')->with('success', 'Jenis stakeholder berhasil ditambahkan.');
        } catch (\Exception $e) {
            DB::rollBack();
            return redirect()->back()->withErrors(['error' => 'Gagal menambahkan jenis stakeholder: ' . $e->getMessage()]);
        }
    }

    public function detail($id)
    {
        if (empty($id)) :
            return redirect()->route("tjsl.setting-parameter.stakeholder-type.index");
        endif;

        // Get Detail Jenis Stakeholder
        $details = JenisStakeholder::where("jenis_stakeholder_tjsl.id", $id)
            ->with('stakeholders')
            ->select(
                'jenis_stakeholder_tjsl.id',
                'jenis_stakeholder_tjsl.nama'
            )
            ->first();

        if ($details->stakeholders()->count() > 0) {
            $disableButtonDelete = true;
        }

        if (empty($details)) :
            return redirect()->route("tjsl.setting-parameter.stakeholder-type.index");
        endif;

        // Create logs
        $this->auditCustomLog(JenisStakeholder::class, "Open Detail Jenis Stakeholder", $id);

        return Inertia::render("TJSL/MasterData/SettingParameter/StakeholderType/Detail", [
            "details" => $details,
            "disableButtonDelete" => $disableButtonDelete ?? false
        ]);
    }

    public function edit($id)
    {
        if (empty($id)) :
            return redirect()->route("tjsl.setting-parameter.stakeholder-type.index");
        endif;

        // Get Detail Partai
        $details = JenisStakeholder::where("jenis_stakeholder_tjsl.id", $id)
            ->select(
                'jenis_stakeholder_tjsl.id',
                'jenis_stakeholder_tjsl.nama'
            )
            ->first();

        if (empty($details)) :
            return redirect()->route("tjsl.setting-parameter.stakeholder-type.index");
        endif;

        // Create logs
        $this->auditCustomLog(JenisStakeholder::class, "Open Edit Jenis Stakeholder", $id);

        return Inertia::render("TJSL/MasterData/SettingParameter/StakeholderType/Edit", [
            "details" => $details
        ]);
    }

    public function update(Request $request)
    {
        $messages = [
            'form.id.required' => 'ID jenis stakeholder wajib diisi.',
            'form.id.exists' => 'ID jenis stakeholder tidak ditemukan.',
            'form.nama.required' => 'Nama jenis stakeholder wajib diisi.',
            'form.nama.string' => 'Nama jenis stakeholder harus berupa teks.',
            'form.nama.max' => 'Nama jenis stakeholder maksimal 255 karakter.',
        ];

        $request->validate([
            'form.id' => 'required|exists:jenis_stakeholder_tjsl,id',
            'form.nama' => 'required|string|max:255',
        ], $messages);

        DB::beginTransaction();
        try {
            $stakeholderType = JenisStakeholder::findOrFail($request->input('form.id'));
            $stakeholderType->nama = $request->input('form.nama');
            $stakeholderType->updated_by = auth()->user()->id ?? null;
            $stakeholderType->save();
            DB::commit();
            return redirect()->route('tjsl.setting-parameter.stakeholder-type.index')->with('success', 'Jenis stakeholder berhasil diperbarui.');
        } catch (\Exception $e) {
            DB::rollBack();
            return redirect()->back()->withErrors(['error' => 'Gagal memperbarui jenis stakeholder: ' . $e->getMessage()]);
        }
    }

    public function destroy($id)
    {
        if (empty($id)) :
            return redirect()->route("tjsl.setting-parameter.stakeholder-type.index");
        endif;

        DB::beginTransaction();
        try {
            $partai = JenisStakeholder::findOrFail($id);
            $partai->delete();
            DB::commit();
            return redirect()->route('tjsl.setting-parameter.stakeholder-type.index')->with('success', 'Jenis stakeholder berhasil dihapus.');
        } catch (\Exception $e) {
            DB::rollBack();
            return redirect()->back()->withErrors(['error' => $e->getMessage()]);
        }
    }
}
