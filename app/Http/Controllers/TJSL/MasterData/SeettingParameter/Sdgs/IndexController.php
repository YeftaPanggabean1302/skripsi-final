<?php

namespace App\Http\Controllers\TJSL\MasterData\SeettingParameter\Sdgs;

use App\Domain\TJSL\LogHistory\Traits\LogHistoryTjslTraits;
use App\Domain\TJSL\MasterData\Models\AssessmentTJSL;
use App\Domain\TJSL\MasterData\Models\Sdgs;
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
        return Inertia::render('TJSL/MasterData/SettingParameter/Sdgs/Index');
    }

    public function list(Request $request)
    {
        $query = Sdgs::leftJoin('status_tjsl as st', 'sdgs_tjsl.status_id', '=', 'st.id')
            ->select(
                'sdgs_tjsl.id',
                'sdgs_tjsl.nama',
                'sdgs_tjsl.images',
                'st.status as status'
            );

        if ($request->has('status') && !empty($request->input('status'))) {
            $query->where('st.status', $request->input('status'));
        }

        // Filter by search term if provided
        if ($request->has('search') && !empty($request->input("search"))) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('sdgs_tjsl.nama', 'like', "%$search%");
            });
        }

        // Sort by request if exist
        if ($request->has('sortColumn') && !empty($request->input('sortColumn'))) :
            $query->orderBy($request->input('sortColumn'), $request->input("sortOrder"));
        else :
            $query->orderBy('sdgs_tjsl.updated_at', "DESC");
        endif;

        $data = $query->paginate($request->get('per_page', 10));

        // Add index number and image URLs to each item
        $data->getCollection()->transform(function ($item, $key) use ($data) {
            $item->index = $data->firstItem() + $key;
            $images = json_decode($item->images, true);
            if (is_array($images) && count($images) > 0) {
                $item->image_urls = array_map(function ($filename) {
                    return url('/storage/uploads/sdgs/' . $filename);
                }, $images);
                $item->image_url = url('/storage/uploads/sdgs/' . $images[0]);
            } else {
                $item->image_urls = [];
                $item->image_url = null;
            }
            return $item;
        });

        return [
            'data' => $data
        ];
    }

    public function create()
    {
        return Inertia::render('TJSL/MasterData/SettingParameter/Sdgs/Create');
    }

    public function rules()
    {
        return [
            'form.nama' => 'required|string|max:255',
            'form.images' => 'nullable|array',
            'form.images.*' => 'image|mimes:jpeg,png,jpg,gif,svg|max:2048',
        ];
    }

    public function store(Request $request)
    {
        $request->validate([
            'form.nama_sdgs' => 'required|string|max:255',
            'form.images' => 'nullable|array',
            'form.images.*' => 'image|mimes:jpeg,png,jpg,gif,svg|max:10240',
        ]);

        $fileData   = $request->file('form');
        foreach ($fileData["images"] as $key => $value) :
            $fileNames[] = fileUploadNameUnix($value->getClientOriginalName());
            $path = $value->storeAs('uploads/sdgs', fileUploadNameUnix($value->getClientOriginalName()), 'public'); // Store in the public/sdgs directory
        endforeach;

        $status = StatusTJSL::where('status', 'Aktif')->first();

        DB::beginTransaction();
        try {
            Sdgs::create([
                'nama' => $request->input('form.nama_sdgs'),
                'images' => json_encode((array) $fileNames, JSON_UNESCAPED_UNICODE),
                'created_by' => auth()->user()->id ?? null,
                'updated_by' => auth()->user()->id ?? null,
                'status_id' => $status->id ?? null,
            ]);
            DB::commit();
            return redirect()->route('tjsl.setting-parameter.sdgs.index')->with('success', 'Data saved successfully!!');
        } catch (\Exception $e) {
            DB::rollBack();
            Log::error('Error Create SDGs: ' . $e->getMessage());
            return redirect()->back()->withErrors(['error' => 'Something went wrong!']);
        }
    }

    public function detail($id)
    {
        if (empty($id)) {
            return redirect()->route("tjsl.setting-parameter.sdgs.index");
        }

        // Get Detail SDGs
        $details = Sdgs::where("sdgs_tjsl.id", $id)
            ->leftJoin('status_tjsl as st', 'sdgs_tjsl.status_id', '=', 'st.id')
            ->select(
                'sdgs_tjsl.id',
                'sdgs_tjsl.nama',
                'sdgs_tjsl.images',
                'st.status as status'
            )
            ->first();

        $assessments = AssessmentTJSL::select(
            'assessment_tjsl.id',
            'assessment_tjsl.sdgs',
        );

        $disableButtonDelete = false;
        $assessmentsList = $assessments->get();
        foreach ($assessmentsList as $assessment) {
            // Pastikan sdgs adalah array
            $sdgsValues = is_array($assessment->sdgs) ? $assessment->sdgs : json_decode($assessment->sdgs, true);
            if (is_array($sdgsValues)) {
                foreach ($sdgsValues as $sdgsId) {
                    if ($sdgsId == $details->id) {
                        $disableButtonDelete = true;
                        break 2; // keluar dari kedua foreach
                    }
                }
            }
        }

        if (empty($details)) {
            return redirect()->route("tjsl.setting-parameter.sdgs.index");
        }

        // Prepare image URLs
        $images = json_decode($details->images, true);
        if (is_array($images) && count($images) > 0) {
            $details->image_urls = array_map(function ($filename) {
                return url('/storage/uploads/sdgs/' . $filename);
            }, $images);
            $details->image_url = url('/storage/uploads/sdgs/' . $images[0]);
        } else {
            $details->image_urls = [];
            $details->image_url = null;
        }

        // Create logs
        $this->auditCustomLog(Sdgs::class, "Open Detail SDGs", $id);

        return Inertia::render("TJSL/MasterData/SettingParameter/Sdgs/Detail", [
            "details" => $details,
            "disableButtonDelete" => $disableButtonDelete ?? false
        ]);
    }

    public function edit($id)
    {
        if (empty($id)) {
            return redirect()->route("tjsl.setting-parameter.sdgs.index");
        }

        // Get Detail SDGs
        $details = Sdgs::where("sdgs_tjsl.id", $id)
            ->leftJoin('status_tjsl as st', 'sdgs_tjsl.status_id', '=', 'st.id')
            ->select(
                'sdgs_tjsl.id',
                'sdgs_tjsl.nama',
                'sdgs_tjsl.images',
                'st.status as status'
            )
            ->first();

        if (empty($details)) {
            return redirect()->route("tjsl.setting-parameter.sdgs.index");
        }

        // Prepare image URLs
        $images = json_decode($details->images, true);
        if (is_array($images) && count($images) > 0) {
            $details->image_urls = array_map(function ($filename) {
                return url('/storage/uploads/sdgs/' . $filename);
            }, $images);
            $details->image_url = url('/storage/uploads/sdgs/' . $images[0]);
        } else {
            $details->image_urls = [];
            $details->image_url = null;
        }

        // Create logs
        $this->auditCustomLog(Sdgs::class, "Open Edit SDGs", $id);

        return Inertia::render("TJSL/MasterData/SettingParameter/Sdgs/Edit", [
            "details" => $details
        ]);
    }

    public function update(Request $request)
    {
        $messages = [
            'form.id.required' => 'ID SDGs wajib diisi.',
            'form.id.exists' => 'ID SDGs tidak ditemukan.',
            'form.nama.required' => 'Nama SDGs wajib diisi.',
            'form.nama.string' => 'Nama SDGs harus berupa teks.',
            'form.nama.max' => 'Nama SDGs maksimal 255 karakter.',
        ];

        $request->validate([
            'form.id' => 'required|exists:sdgs_tjsl,id',
            'form.nama' => 'required|string|max:255',
        ], $messages);

        $status = StatusTJSL::where('status', $request->input('form.status'))->first();

        DB::beginTransaction();
        try {
            $sdgs = Sdgs::findOrFail($request->input('form.id'));
            $sdgs->nama = $request->input('form.nama');

            $fileNames = [];
            if ($request->hasFile('form.images')) {
                // Hapus gambar lama jika ada
                $oldImages = json_decode($sdgs->images, true);
                if (is_array($oldImages)) {
                    foreach ($oldImages as $oldImage) {
                        $oldPath = storage_path('app/public/uploads/sdgs/' . $oldImage);
                        if (file_exists($oldPath)) {
                            @unlink($oldPath);
                        }
                    }
                }
                // Simpan gambar baru
                foreach ($request->file('form.images') as $file) {
                    $fileNames[] = fileUploadNameUnix($file->getClientOriginalName());
                    $file->storeAs('uploads/sdgs', fileUploadNameUnix($file->getClientOriginalName()), 'public');
                }
                $sdgs->images = json_encode($fileNames, JSON_UNESCAPED_UNICODE);
            }

            $sdgs->status_id = $status->id;
            $sdgs->updated_by = auth()->user()->id ?? null;
            $sdgs->save();
            DB::commit();
            return redirect()->route('tjsl.setting-parameter.sdgs.index')->with('success', 'Data updated successfully!!');
        } catch (\Exception $e) {
            DB::rollBack();
            Log::error('Error Update SDGs: ' . $e->getMessage());
            return redirect()->back()->withErrors(['error' => 'Something went wrong!']);
        }
    }


    public function destroy($id)
    {
        if (empty($id)) {
            return redirect()->route("tjsl.setting-parameter.sdgs.index");
        }

        DB::beginTransaction();
        try {
            $sdgs = Sdgs::findOrFail($id);

            // Tidak perlu menghapus gambar karna data masih ada di database
            // $images = json_decode($sdgs->images, true);
            // if (is_array($images)) {
            //     foreach ($images as $image) {
            //         $imagePath = storage_path('app/public/uploads/sdgs/' . $image);
            //         if (file_exists($imagePath)) {
            //             @unlink($imagePath);
            //         }
            //     }
            // }

            $sdgs->delete();
            DB::commit();
            return redirect()->route('tjsl.setting-parameter.sdgs.index')->with('success', 'SDGs berhasil dihapus.');
        } catch (\Exception $e) {
            DB::rollBack();
            return redirect()->back()->withErrors(['error' => $e->getMessage()]);
        }
    }
}
