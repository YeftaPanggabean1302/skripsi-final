<?php

namespace App\Http\Controllers\TJSL\MasterData\SeettingParameter\GeneralSetting;

use App\Domain\TJSL\LogHistory\Traits\LogHistoryTjslTraits;
use App\Domain\TJSL\MasterData\Models\GeneralSetting;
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
        return Inertia::render('TJSL/MasterData/SettingParameter/GeneralSetting/Index');
    }

    public function list(Request $request)
    {
        $query = GeneralSetting::query()
            ->select(
                'settings_tjsl.id',
                'settings_tjsl.name',
                'settings_tjsl.type',
                'settings_tjsl.value',
            );

        // Filter by search term if provided
        if ($request->has('search') && !empty($request->input("search"))) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('settings_tjsl.name', 'like', "%$search%");
            });
        }

        // Sort by request if exist
        if ($request->has('sortColumn') && !empty($request->input('sortColumn'))) :
            $query->orderBy($request->input('sortColumn'), $request->input("sortOrder"));
        else :
            $query->orderBy('settings_tjsl.updated_at', "DESC");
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
        return Inertia::render('TJSL/MasterData/SettingParameter/GeneralSetting/Create');
    }

    /**
     * Store a newly created resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\RedirectResponse
     */
    public function store(Request $request)
    {
        $messages = [
            'form.nama_general_setting.required' => 'Nama wajib diisi.',
            'form.nama_general_setting.string' => 'Nama harus berupa teks.',
            'form.nama_general_setting.max' => 'Nama maksimal 255 karakter.',
            'form.tipe.required' => 'Tipe wajib diisi.',
            'form.tipe.string' => 'Tipe harus berupa teks.',
            'form.tipe.max' => 'Tipe maksimal 255 karakter.',
            'form.value.required' => 'Value wajib diisi.',
            'form.value.string' => 'Value harus berupa teks.',
            'form.value.max' => 'Value maksimal 255 karakter.',
            'form.options.required' => 'Options wajib diisi jika tipe adalah "option".',
            'form.options.string' => 'Options harus berupa teks.',
            'form.options.max' => 'Options maksimal 255 karakter.',
        ];

        $rules = [
            'form.nama_general_setting' => 'required|string|max:255',
            'form.tipe' => 'required|string|max:255',
        ];

        if ($request->input('form.tipe') === 'option') {
            $rules['form.options'] = 'required|array|max:255';
            $values = json_encode((array) $request->input('form.options'), JSON_UNESCAPED_UNICODE);
        }

        if ($request->input('form.tipe') === 'text' || $request->input('form.tipe') === 'textarea') {
            $rules['form.value'] = 'required|string|max:255';
            $values = $request->input('form.value');
        }

        $request->validate($rules, $messages);

        DB::beginTransaction();
        try {
            $data = [
                'name' => $request->input('form.nama_general_setting'),
                'type' => $request->input('form.tipe'),
                'value' => $values ?? null,
                'created_by' => auth()->user()->id ?? null,
                'updated_by' => auth()->user()->id ?? null,
            ];

            GeneralSetting::create($data);
            DB::commit();
            return redirect()->route('tjsl.setting-parameter.general-setting.index')->with('success', 'Data saved successfully!!');
        } catch (\Exception $e) {
            DB::rollBack();
            Log::error('Error Create General Setting: ' . $e->getMessage());
            return redirect()->back()->withErrors(['error' => 'Something went wrong!']);
        }
    }

    public function detail($id)
    {
        if (empty($id)) {
            return redirect()->route("tjsl.setting-parameter.general-setting.index");
        }

        $details = GeneralSetting::where("settings_tjsl.id", $id)
            ->select(
                'settings_tjsl.id',
                'settings_tjsl.name',
                'settings_tjsl.type',
                'settings_tjsl.value'
            )
            ->first();

        if (empty($details)) {
            return redirect()->route("tjsl.setting-parameter.general-setting.index");
        }

        // Jika type === option, ubah value ke array dan tambahkan ke options
        if ($details->type === 'option') {
            $options = json_decode($details->value, true) ?? [];
            $details->options = $options;
            $details->value = null;
        }

        // Create logs
        $this->auditCustomLog(GeneralSetting::class, "Open Detail Tab", $id);

        return Inertia::render("TJSL/MasterData/SettingParameter/GeneralSetting/Detail", [
            "details" => $details,
        ]);
    }

    public function edit($id)
    {
        if (empty($id)) {
            return redirect()->route("tjsl.setting-parameter.general-setting.index");
        }

        $details = GeneralSetting::where("settings_tjsl.id", $id)
            ->select(
                'settings_tjsl.id',
                'settings_tjsl.name',
                'settings_tjsl.type',
                'settings_tjsl.value'
            )
            ->first();

        if (empty($details)) {
            return redirect()->route("tjsl.setting-parameter.general-setting.index");
        }

        // Jika type === option, ubah value ke array dan tambahkan ke options
        if ($details->type === 'option') {
            $options = json_decode($details->value, true) ?? [];
            $details->options = $options;
            $details->value = null;
        }

        // Create logs
        $this->auditCustomLog(GeneralSetting::class, "Open Edit General Setting", $id);

        return Inertia::render("TJSL/MasterData/SettingParameter/GeneralSetting/Edit", [
            "details" => $details
        ]);
    }

    public function update(Request $request)
    {
        $messages = [
            'form.name.required' => 'Nama wajib diisi.',
            'form.name.string' => 'Nama harus berupa teks.',
            'form.name.max' => 'Nama maksimal 255 karakter.',
            'form.type.required' => 'Tipe wajib diisi.',
            'form.type.string' => 'Tipe harus berupa teks.',
            'form.type.max' => 'Tipe maksimal 255 karakter.',
            'form.value.required' => 'Value wajib diisi.',
            'form.value.string' => 'Value harus berupa teks.',
            'form.value.max' => 'Value maksimal 255 karakter.',
            'form.options.required' => 'Options wajib diisi jika tipe adalah "option".',
            'form.options.array' => 'Options harus berupa array.',
            'form.options.max' => 'Options maksimal 255 karakter.',
        ];

        $rules = [
            'form.id' => 'required|integer|exists:settings_tjsl,id',
            'form.name' => 'required|string|max:255',
            'form.type' => 'required|string|max:255',
        ];

        if ($request->input('form.type') === 'option') {
            $rules['form.options'] = 'required|array|max:255';
            $values = json_encode((array) $request->input('form.options'), JSON_UNESCAPED_UNICODE);
        }

        if ($request->input('form.type') === 'text' || $request->input('form.type') === 'textarea') {
            $rules['form.value'] = 'required|string|max:255';
            $values = $request->input('form.value');
        }

        $request->validate($rules, $messages);

        DB::beginTransaction();
        try {
            $setting = GeneralSetting::findOrFail($request->input('form.id'));
            $setting->name = $request->input('form.name');
            $setting->type = $request->input('form.type');
            $setting->value = $values ?? null;
            $setting->updated_by = auth()->user()->id ?? null;
            $setting->save();

            DB::commit();
            return redirect()->route('tjsl.setting-parameter.general-setting.index')->with('success', 'Data updated successfully!!');
        } catch (\Exception $e) {
            DB::rollBack();
            Log::error('Error Update General Setting: ' . $e->getMessage());
            return redirect()->back()->withErrors(['error' => 'Something went wrong!']);
        }
    }

    public function destroy($id)
    {
        if (empty($id)) {
            return redirect()->route("tjsl.setting-parameter.general-setting.index");
        }

        DB::beginTransaction();
        try {
            $setting = GeneralSetting::findOrFail($id);
            $setting->delete();
            DB::commit();
            return redirect()->route('tjsl.setting-parameter.general-setting.index')->with('success', 'General setting berhasil dihapus.');
        } catch (\Exception $e) {
            DB::rollBack();
            return redirect()->back()->withErrors(['error' => 'Gagal menghapus general setting: ' . $e->getMessage()]);
        }
    }
}
