<?php

namespace App\Http\Controllers\TJSL\MasterData\SeettingParameter\StakeholderType;

use App\Domain\TJSL\LogHistory\Traits\LogHistoryTjslTraits;
use App\Domain\TJSL\MasterData\Models\JenisStakeholder;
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
        return Inertia::render('TJSL/MasterData/SettingParameter/StakeholderType/Index');
    }

    public function list(Request $request)
    {
        $query = JenisStakeholder::leftJoin('status_tjsl as st', 'jenis_stakeholder_tjsl.status_id', '=', 'st.id')
            ->select(
                'jenis_stakeholder_tjsl.id',
                'jenis_stakeholder_tjsl.nama',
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
            return redirect()->route('tjsl.setting-parameter.stakeholder-type.index')->with('success', 'Data saved successfully!!');
        } catch (\Exception $e) {
            DB::rollBack();
            Log::error('Error Create Jenis Stakeholder: ' . $e->getMessage());
            return redirect()->back()->withErrors(['error' => 'Something went wrong!']);
        }
    }

    public function detail($id)
    {
        if (empty($id)) :
            return redirect()->route("tjsl.setting-parameter.stakeholder-type.index");
        endif;

        // Get Detail Jenis Stakeholder
        $details = JenisStakeholder::where("jenis_stakeholder_tjsl.id", $id)
            ->leftJoin('status_tjsl as st', 'jenis_stakeholder_tjsl.status_id', '=', 'st.id')
            ->with('stakeholders')
            ->select(
                'jenis_stakeholder_tjsl.id',
                'jenis_stakeholder_tjsl.nama',
                'st.status as status'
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
            ->leftJoin('status_tjsl as st', 'jenis_stakeholder_tjsl.status_id', '=', 'st.id')
            ->select(
                'jenis_stakeholder_tjsl.id',
                'jenis_stakeholder_tjsl.nama as jenis_stakeholder',
                'st.status as status'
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
            'form.jenis_stakeholder.required' => 'Nama jenis stakeholder wajib diisi.',
            'form.jenis_stakeholder.string' => 'Nama jenis stakeholder harus berupa teks.',
            'form.jenis_stakeholder.max' => 'Nama jenis stakeholder maksimal 255 karakter.',
        ];

        $request->validate([
            'form.id' => 'required|exists:jenis_stakeholder_tjsl,id',
            'form.jenis_stakeholder' => 'required|string|max:255',
            'form.status' => 'required|string',
        ], $messages);

        $status = \App\Domain\TJSL\MasterData\Models\StatusTJSL::where('status', $request->input('form.status'))->first();

        DB::beginTransaction();
        try {
            $stakeholderType = JenisStakeholder::findOrFail($request->input('form.id'));
            $stakeholderType->nama = $request->input('form.jenis_stakeholder');
            $stakeholderType->status_id = $status ? $status->id : null;
            $stakeholderType->updated_by = auth()->user()->id ?? null;
            $stakeholderType->save();
            DB::commit();
            return redirect()->route('tjsl.setting-parameter.stakeholder-type.index')->with('success', 'Data updated successfully!!');
        } catch (\Exception $e) {
            DB::rollBack();
            Log::error('Error updated Jenis Stakeholder Ekonomi: ' . $e->getMessage());
            return redirect()->back()->withErrors(['error' => 'Something went wrong!']);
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
