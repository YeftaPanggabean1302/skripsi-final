<?php

namespace App\Http\Controllers\TJSL\MasterData\SuratPernyataan;

use App\Domain\IAM\Models\User;
use App\Domain\TJSL\LogHistory\Traits\LogHistoryTjslTraits;
use App\Domain\TJSL\MasterData\Models\GeneralSetting;
use App\Domain\TJSL\MasterData\Models\SuratPernyataan;
use App\Domain\TJSL\LogHistory\Models\LogHistoryTjsl;
use App\Domain\TJSL\MasterData\Models\Covenant;
use App\Domain\TJSL\MasterData\Models\PksTjsl;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use App\Domain\TJSL\MasterData\Models\Proposal;
use Inertia\Inertia;
use App\Domain\TJSL\Traits\Proposal as ProposalTrait;
use Carbon\Carbon;
use Illuminate\Support\Facades\Log;
use App\Services\NotificationService;


class IndexController extends Controller
{
    use ProposalTrait;
    use LogHistoryTjslTraits;


    public function index()
    {
        return Inertia::render('TJSL/MasterData/SuratPernyataan/Index');
    }

    public function list(Request $request)
    {
        $users_pic_id = Auth::user()->id;
        $perissions = Auth::user()->role->permissions->pluck('key')->toArray();

        $query = SuratPernyataan::with(['proposal.lembagaPenerimaBantuan', 'proposal.assessment.tema'])
            ->leftJoin('proposal_tjsl', 'surat_pernyataan_tjsl.proposal_id', '=', 'proposal_tjsl.id')
            ->leftJoin('lembaga_penerima_bantuan_tjsl', 'proposal_tjsl.lembaga_penerima_bantuan_id', '=', 'lembaga_penerima_bantuan_tjsl.id')
            ->leftJoin('status_tjsl as st', 'surat_pernyataan_tjsl.status_id', '=', 'st.id')
            ->leftJoin('assessment_tjsl', 'proposal_tjsl.id', '=', 'assessment_tjsl.proposal_id')
            ->leftJoin('tema_tjsl', 'assessment_tjsl.tema_id', '=', 'tema_tjsl.id')
            ->leftJoin('users', 'surat_pernyataan_tjsl.users_pic_id', '=', 'users.id')
            ->select(
                'surat_pernyataan_tjsl.id',
                'surat_pernyataan_tjsl.proposal_id',
                'surat_pernyataan_tjsl.tahun as tahun_penerimaan_bantuan',
                'proposal_tjsl.no_proposal as nomor_proposal',
                'lembaga_penerima_bantuan_tjsl.nama as nama_lembaga_penerima_bantuan',
                DB::raw("FORMAT(surat_pernyataan_tjsl.tanggal_surat, 'dd/MM/yyyy') as tanggal_surat_pernyataan"),
                'st.status as status',
                'surat_pernyataan_tjsl.created_at',
                'surat_pernyataan_tjsl.updated_at',
                'tema_tjsl.tema as sektor',
                'users.name as pic_pt_smi'
            )->when(
                !in_array('tjsl-surat-pernyataan-change-pic', $perissions),
                function ($q) use ($users_pic_id) {
                    $q->where('surat_pernyataan_tjsl.users_pic_id', $users_pic_id);
                }
            );

        // Filter by search term if provided
        if ($request->has('search') && !empty($request->input("search"))) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('lembaga_penerima_bantuan_tjsl.nama', 'like', "%$search%")
                    ->orWhere('proposal_tjsl.no_proposal', 'like', "%$search%")
                    ->orWhere('surat_pernyataan_tjsl.tahun', 'like', "%$search%")
                    ->orWhere('st.status', 'like', "%$search%")
                    ->orWhere('tema_tjsl.tema', 'like', "%$search%")
                    ->orWhere(DB::raw("FORMAT(surat_pernyataan_tjsl.tanggal_surat, 'dd/MM/yyyy')"), 'like', "%$search%");
            });
        }

        if ($request->has('pic') && !empty($request->input('pic'))) {
            $query->where('surat_pernyataan_tjsl.users_pic_id', $request->input('pic'));
        }

        if ($request->has('year') && !empty($request->input('year'))) {
            $query->where('surat_pernyataan_tjsl.tahun', $request->input('year'));
        }
        if ($request->has('status') && !empty($request->input('status'))) {
            $query->where('st.status', $request->input('status'));
        }

        // Sort by request if exist
        if ($request->has('sortColumn') && !empty($request->input('sortColumn'))) :
            $query->orderBy($request->input('sortColumn'), $request->input("sortOrder"));
        else :
            $query->orderBy('surat_pernyataan_tjsl.updated_at', "DESC");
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
        $currentYear = date('Y');
        $tahunPenerimaanBantuan = collect(range($currentYear - 5, $currentYear + 5))
            ->map(function ($year) {
                return [
                    'id' => $year,
                    'tahun_penerimaan_bantuan' => $year,
                ];
            })
            ->values();

        // Efficient retrieval for large datasets
        $permissions = Auth::user()->role->permissions->pluck('key')->toArray();
        $proposals = [];
        Proposal::whereHas('assessment', function ($query) use ($permissions) {
            $query->whereHas('status', function ($q) {
                $q->where('status', '!=', 'draft');
            });

            if (!in_array(\App\Domain\IAM\Constants\PermissionConstant::TJSL_SURAT_PERNYATAAN_CHANGE_PIC, $permissions)) {
                $query->where('users_pic_id', Auth::user()->id);
            }
        })
            ->whereDoesntHave('suratPernyataan')
            ->select('id', 'no_proposal', 'lembaga_penerima_bantuan_id')
            ->with(['lembagaPenerimaBantuan:id,nama'])
            ->chunk(1000, function ($chunk) use (&$proposals) {
                foreach ($chunk as $proposal) {
                    $proposals[] = [
                        'id' => $proposal->id,
                        'no_proposal' => $proposal->no_proposal . ' - ' . ($proposal->lembagaPenerimaBantuan->nama ?? ''),
                    ];
                }
            });

        $suratPernyataanMemerlukanPKS = json_decode(getSettingTJSL('suratPernyataanMemerlukanPKS'), true);

        return Inertia::render('TJSL/MasterData/SuratPernyataan/Create', [
            'tahunPenerimaanBantuan' => $tahunPenerimaanBantuan,
            'proposals' => $proposals,
            'suratPernyataanMemerlukanPKS' => $suratPernyataanMemerlukanPKS['value'] ?? 0,
        ]);
    }

    public function store(Request $request)
    {
        if ($request->input('status') === 'Selesai') {
            $request->validate([
                'form.proposal_id' => 'required|exists:proposal_tjsl,id',
                'form.tanggal_surat_pernyataan' => 'required|date',
                'form.images' => 'required|array',
                'form.images.*' => 'file|mimes:pdf', // Adjust file types and size as needed
            ]);
        } else {
            $request->validate([
                'form.proposal_id' => 'required|exists:proposal_tjsl,id',
            ]);
        }

        $forms      = $request->input('form');
        $fileData   = $request->file('form');
        $status     = $request->input('status');

        $fileNames  = [];

        if (isset($fileData["images"]) || !empty($fileData["images"])) {
            foreach ($fileData["images"] as $key => $value) :
                $fileNames[] = fileUploadNameUnix($value->getClientOriginalName());
                $path = $value->storeAs('tjsl/uploads/surat-pernyataan', fileUploadNameUnix($value->getClientOriginalName()), 'public'); // Store in the public/sdgs directory
            endforeach;
        }

        $status_tjsl = DB::table('status_tjsl')->where('status', $status)->first();
        if ($status_tjsl) {
            $status_id = $status_tjsl->id;
        } else {
            return redirect()->route("tjsl.surat-pernyataan.index")->with('error', 'Status not found!');
        }

        DB::beginTransaction();
        try {
            $suratPernyataan = SuratPernyataan::create([
                'proposal_id' => $forms['proposal_id'],
                'tahun' => $forms['tahun_penerimaan_bantuan'] ?? null, // Optional field
                'tanggal_surat' => !empty($forms['tanggal_surat_pernyataan']) ? Carbon::parse($forms['tanggal_surat_pernyataan'])->format('Y-m-d') : null,
                'pks' => $forms['diperlukan_pks'] === 'ya' ? 1 : 0, // Default to 'tidak' if not set
                'dokument' => !empty($fileNames) ? json_encode($fileNames) : null,
                'users_pic_id' => Auth::user()->id,
                'created_by' => Auth::user()->id,
                'updated_by' => Auth::user()->id,
                'status_id' => $status_id,
            ]);

            if ($status == 'Selesai' && $forms['diperlukan_pks'] === 'ya' && !isset($suratPernyataan->perjanjianKerjaSama)) {
                $baruStatus = DB::table('status_tjsl')->where('status', 'Baru')->first();
                $newPks = PksTjsl::create([
                    'surat_pernyataan_id' => $suratPernyataan->id,
                    'status_id' => $baruStatus->id,
                    'created_by' => auth()->user()->id,
                ]);

                $this->saveLog('perjanjian_kerjasama_tjsl', $newPks->id, "create new record status : " . ($baruStatus->status ?? ''), Auth::user()->id);
            }

            DB::commit();
            $this->saveLog('surat_pernyataan_tjsl', $suratPernyataan->id, "create new record status : " . ($statusString->status ?? ''), Auth::user()->id);

            return redirect()->route('tjsl.surat-pernyataan.index')->with('success', 'Data saved successfully!!');
        } catch (\Exception $e) {
            DB::rollback();
            Log::error('Error create Surat Pernyataan: ' . $e->getMessage());
            return redirect()->route("tjsl.surat-pernyataan.index")->with('error', 'Something went wrong!');
        }
    }

    public function detail($id)
    {
        if (empty($id)) {
            return redirect()->route("tjsl.surat-pernyataan.index");
        }

        $details = SuratPernyataan::with([
            'proposal.lembagaPenerimaBantuan',
            'proposal.assessment',
            'status',
            'users'
        ])->where("id", $id)->first();

        if (empty($details)) {
            return redirect()->route("tjsl.surat-pernyataan.index");
        }

        // Decode dokument field
        $dokuments = [];
        if (!empty($details->dokument)) {
            $decoded = json_decode($details->dokument, true);
            if (is_array($decoded)) {
                $dokuments = $decoded;
            } elseif (!empty($decoded)) {
                $dokuments = [$decoded];
            }
        }
        $details->dokuments = $dokuments;

        $details->dokuments_assesment = [$details->proposal->assessment->nama_file ?? ''];

        // Create logs
        $this->auditCustomLog(SuratPernyataan::class, "Open Detail Tab", $id);

        return Inertia::render("TJSL/MasterData/SuratPernyataan/Detail", [
            "details" => $details
        ]);
    }

    public function edit($id)
    {
        if (empty($id)) {
            return redirect()->route("tjsl.surat-pernyataan.index");
        }

        $getDataSP = SuratPernyataan::with([
            'proposal.lembagaPenerimaBantuan',
            'proposal.assessment',
            'status',
            'users'
        ])->where('id', $id)->first();

        $details = [
            'id' => $getDataSP->id,
            'proposal_id' => $getDataSP->proposal_id,
            'no_proposal' => $getDataSP->proposal->no_proposal ?? '',
            'nama_lembaga_penerima_bantuan' => $getDataSP->proposal->lembagaPenerimaBantuan->nama ?? '',
            'alamat_lembaga_penerima_bantuan' => $getDataSP->proposal->lembagaPenerimaBantuan->alamat ?? '',
            'nama_file_assessment' => $getDataSP->proposal->assessment ? $getDataSP->proposal->assessment->nama_file : '',
            'nominal_yang_disetujui' => $getDataSP->proposal->assessment ? $getDataSP->proposal->assessment->jumlah_bantuan_disetujui : 0,
            'tahun_penerimaan_bantuan' => $getDataSP->tahun,
            'tanggal_surat_pernyataan' => $getDataSP->tanggal_surat ? Carbon::parse($getDataSP->tanggal_surat)->format('Y-m-d') : '',
            'diperlukan_pks' => $getDataSP->pks == 1 ? 'ya' : 'tidak',
            'sektor_tjsl' => $getDataSP->proposal->assessment->tema->tema ?? '',
            'program_kegiatan' => $getDataSP->proposal->program_kegiatan ?? '',
            'pic_pt_smi' => $getDataSP->users->name ?? '',
            'status' => $getDataSP->status->status ?? '',
            'covenant_id' => 0,
        ];

        if (empty($details)) {
            return redirect()->route("tjsl.surat-pernyataan.index");
        }

        // Decode dokument field
        if (!empty($getDataSP->dokument)) {
            $decodedDokument = json_decode($getDataSP->dokument, true);
            $details['dokument'] = is_array($decodedDokument) ? $decodedDokument : [];
        } else {
            $details['dokument'] = [];
        }

        // Tahun penerimaan bantuan (range -5/+5 dari tahun sekarang)
        $currentYear = date('Y');
        $tahunPenerimaanBantuan = collect(range($currentYear - 5, $currentYear + 5))
            ->map(function ($year) {
                return [
                    'id' => $year,
                    'tahun_penerimaan_bantuan' => $year,
                ];
            })
            ->values();

        $proposals = collect([
            [
                'proposal_id' => $getDataSP->proposal->id,
                'no_proposal' => $getDataSP->proposal->no_proposal . ' - ' . ($getDataSP->proposal->lembagaPenerimaBantuan->nama ?? 'Tidak Diketahui'),
            ]
        ]);

        // Get Covenant if exist
        $covenant = Covenant::where('proposal_id', $getDataSP->proposal_id)->first();

        if ($covenant) :
            $details['covenant_id'] = $covenant->id;
        endif;

        $suratPernyataanMemerlukanPKS = json_decode(getSettingTJSL('suratPernyataanMemerlukanPKS'), true);

        return Inertia::render("TJSL/MasterData/SuratPernyataan/Edit", [
            "details" => $details,
            "tahunPenerimaanBantuan" => $tahunPenerimaanBantuan,
            "proposals" => $proposals,
            'suratPernyataanMemerlukanPKS' => $suratPernyataanMemerlukanPKS['value'] ?? 0,
        ]);
    }

    public function update(Request $request)
    {
        // Validate the request data
        $request->validate([
            'form.proposal_id' => 'required|exists:proposal_tjsl,id',
            'form.tanggal_surat_pernyataan' => 'required|date',
            // 'form.images' => 'required|array',
            // 'form.images.*' => 'file|mimes:pdf', // Adjust file types and size as needed
        ]);

        $forms      = $request->input('form');
        $details   = $request->input('details');
        $status     = $request->input('status');

        $fileNames  = [];

        DB::beginTransaction();
        try {
            $suratPernyataan = SuratPernyataan::findOrFail($details);

            $fileNames = [];
            if ($request->hasFile('form.images')) {
                // Hapus gambar lama jika ada
                $oldImages = json_decode($suratPernyataan->dokument, true);
                if (is_array($oldImages)) {
                    foreach ($oldImages as $oldImage) {
                        $oldPath = storage_path('app/public/tjsl/uploads/surat-pernyataan/' . $oldImage);
                        if (file_exists($oldPath)) {
                            @unlink($oldPath);
                        }
                    }
                }
                // Simpan gambar baru
                foreach ($request->file('form.images') as $file) {
                    $fileNames[] = fileUploadNameUnix($file->getClientOriginalName());
                    $file->storeAs('tjsl/uploads/surat-pernyataan', fileUploadNameUnix($file->getClientOriginalName()), 'public');
                }
            } else {
                // If no new files are uploaded, keep the existing file names
                $fileNames = json_decode($suratPernyataan->dokument, true);
            }

            $status_tjsl = DB::table('status_tjsl')->where('status', $status)->first();
            if ($status_tjsl) {
                $status_id = $status_tjsl->id;
            } else {
                // Handle the case where the status is not found
                return redirect()->route("tjsl.memo-payung.index")->with('error', 'Status not found!');
            }

            $suratPernyataan->update([
                'proposal_id' => $forms['proposal_id'],
                'tahun' => $forms['tahun_penerimaan_bantuan'] ?? null,
                'tanggal_surat' => Carbon::parse($forms['tanggal_surat_pernyataan'])->format('Y-m-d'),
                'pks' => $forms['diperlukan_pks'] === 'ya' ? 1 : 0,
                'dokument' => json_encode($fileNames, JSON_UNESCAPED_UNICODE),
                'users_pic_id' => Auth::user()->id,
                'updated_by' => Auth::user()->id,
                'status_id' => $status_id,
            ]);

            if ($status == 'Selesai' && $forms['diperlukan_pks'] === 'ya' && !isset($suratPernyataan->perjanjianKerjaSama)) {
                $baruStatus = DB::table('status_tjsl')->where('status', 'Baru')->first();
                $newPks = PksTjsl::create([
                    'surat_pernyataan_id' => $suratPernyataan->id,
                    'status_id' => $baruStatus->id,
                    'created_by' => auth()->user()->id,
                ]);
                $this->saveLog('perjanjian_kerjasama_tjsl', $newPks->id, "create new record status : " . ($baruStatus->status ?? ''), Auth::user()->id);
            }

            if ($forms['diperlukan_pks'] === 'tidak' && isset($suratPernyataan->perjanjianKerjaSama)) {
                $suratPernyataan->perjanjianKerjaSama->delete();
            }

            $this->saveLog('surat_pernyataan_tjsl', $details, "update record : ", Auth::user()->id);

            DB::commit();
            return redirect()->route('tjsl.surat-pernyataan.index')->with('success', 'Data updated successfully!!');
        } catch (\Exception $e) {
            DB::rollback();
            Log::error('Error updating Surat Pernyataan: ' . $e->getMessage());
            return redirect()->route("tjsl.surat-pernyataan.index")->with('error', 'Something went wrong!');
        }
    }

    public function destroy($id)
    {
        if (empty($id)) {
            return redirect()->route("tjsl.surat-pernyataan.index");
        }

        DB::beginTransaction();
        try {
            $suratPernyataan = SuratPernyataan::findOrFail($id);

            $suratPernyataan->delete();
            DB::commit();
            return redirect()->route('tjsl.surat-pernyataan.index')->with('success', 'Surat Pernyataan berhasil dihapus.');
        } catch (\Exception $e) {
            DB::rollBack();
            return redirect()->back()->withErrors(['error' => $e->getMessage()]);
        }
    }

    public function getDataProposal(Request $request)
    {
        // check if request not null
        if (!$request) {
            return response()->json(['error' => 'Proposal key not found'], 400);
        }

        // check if request is tahun
        if ($request->has('tahun')) {
            $request->validate([
                'tahun' => 'required',
            ]);

            $permissions = Auth::user()->role->permissions->pluck('key')->toArray();

            // harus memiliki assessment yang sudah di approve
            $getData->whereHas('assessment', function ($query) use ($permissions) {
                $query->whereHas('status', function ($q) {
                    $q->where('status', '!=', 'draft');
                });

                if (!in_array(\App\Domain\IAM\Constants\PermissionConstant::TJSL_SURAT_PERNYATAAN_CHANGE_PIC, $permissions)) {
                    $query->where('users_pic_id', Auth::user()->id);
                }
            });

            $getData->whereDoesntHave('suratPernyataan');

            $setData = $getData->get()
                ->map(function ($proposal) {
                    return [
                        'id' => $proposal->id,
                        'no_proposal' => $proposal->no_proposal . ' - ' . $proposal->lembagaPenerimaBantuan->nama,
                    ];
                });

            $data = [
                'proposals' => $setData,
            ];
        }

        if ($request->has('proposal_id')) {
            $request->validate([
                'proposal_id' => 'required|exists:proposal_tjsl,id',
            ]);

            $getData = $this->getProposalById($request->input('proposal_id'));

            $suratPernyataanMemerlukanPKSSetting = getSettingTJSL('suratPernyataanMemerlukanPKS');
            $suratPernyataanMemerlukanPKS = $suratPernyataanMemerlukanPKSSetting ? json_decode($suratPernyataanMemerlukanPKSSetting, true) : null;
            $threshold = $suratPernyataanMemerlukanPKS['value'] ?? 0;

            $surat_pernyataan_memerlukan_pks = 'tidak';
            if ($getData->suratPernyataan) {
                $surat_pernyataan_memerlukan_pks = (int)$getData->suratPernyataan->pks === 1 ? 'ya' : 'tidak';
            }

            if ($getData->assessment && $getData->assessment->jumlah_bantuan_disetujui >= $threshold) {
                $surat_pernyataan_memerlukan_pks = 'ya';
                $melewati_ambang_batas = true;
            }

            $data = [
                'proposal_id' => $getData->id,
                'no_proposal' => $getData->no_proposal,
                'nama_lembaga_penerima_bantuan' => $getData->lembagaPenerimaBantuan ? $getData->lembagaPenerimaBantuan->nama : null,
                'alamat_lembaga_penerima_bantuan' => $getData->lembagaPenerimaBantuan ? $getData->lembagaPenerimaBantuan->alamat : null,
                'nama_file_assessment' => $getData->assessment ? $getData->assessment->nama_file : null,
                'nominal_yang_disetujui' => $getData->assessment ? $getData->assessment->jumlah_bantuan_disetujui : null,
                'tanggal_assessment' => $getData->assessment && $getData->assessment->created_at
                    ? Carbon::parse($getData->assessment->created_at)->format('Y-m-d')
                    : null,
                'sektor_tjsl' => $getData->assessment ? $getData->assessment->tema->tema : null,
                'program_kegiatan' => $getData->program_kegiatan ? $getData->program_kegiatan : null,
                'pic_pt_smi' => ($getData->suratPernyataan && $getData->suratPernyataan->users) ? $getData->suratPernyataan->users->name : Auth::user()->name,
                'surat_pernyataan_memerlukan_pks' => $surat_pernyataan_memerlukan_pks,
                'tahun' => $getData->tahun ? $getData->tahun : null,
                'tanggal_surat_pernyataan' => ($getData->suratPernyataan && $getData->suratPernyataan->tanggal_surat) ? Carbon::parse($getData->suratPernyataan->tanggal_surat)->format('Y-m-d') : null,
                'dokument' => ($getData->suratPernyataan && $getData->suratPernyataan->dokument) ? json_decode($getData->suratPernyataan->dokument, true) : [],
                'melewati_ambang_batas' => $melewati_ambang_batas ?? false,
            ];
        }

        if ($data) {
            return response()->json($data);
        } else {
            return response()->json(['error' => 'No data found'], 404);
        }
    }

    public function getHistoryLogs($id)
    {
        $query = LogHistoryTjsl::select('history_changes_log_tjsl.id', 'users.name as name', 'history_changes_log_tjsl.created_at', 'history_changes_log_tjsl.actions', 'history_changes_log_tjsl.modules')
            ->leftJoin('users', 'users.id', '=', 'history_changes_log_tjsl.created_by')
            ->where('ids_primary_module', $id)
            ->where('modules', 'surat_pernyataan_tjsl')
            ->orderBy('history_changes_log_tjsl.created_at', 'DESC')
            ->get();

        return [
            'data' => $query
        ];
    }

    public function download($id)
    {
        // Find Surat Pernyataan data
        $surat = SuratPernyataan::find($id);
        $curUser = Auth::user();
        $fileNotExist = [];

        if (empty($surat)) {
            return redirect()->route("tjsl.surat-pernyataan.index")->with('error', 'Data not found!');
        }

        // Check if file exists
        $files = json_decode($surat->dokument);

        if (empty($files)) {
            return redirect()->route("tjsl.surat-pernyataan.index")->with('error', 'No file can be downloaded!');
        }

        foreach ($files as $file) {
            $fullPath = public_path('storage/tjsl/uploads/surat-pernyataan/' . $file);
            if (!file_exists($fullPath)) {
                $fileNotExist[] = $file;
            }
        }

        if (count($fileNotExist) === count($files)) {
            return redirect()->route("tjsl.surat-pernyataan.index")->with('error', 'No file can be downloaded!');
        }

        // Create a new zip file
        $zip = new \ZipArchive();
        $zipFileName = 'surat_pernyataan_' . $surat->id . '.zip';
        $zipFilePath = storage_path('app/public/' . $zipFileName);

        if ($zip->open($zipFilePath, \ZipArchive::CREATE) !== TRUE) {
            return redirect()->route("tjsl.surat-pernyataan.index")->with('error', 'Failed to create zip file!');
        }

        // Add files to the zip archive
        foreach ($files as $file) {
            $fullPath = public_path('storage/tjsl/uploads/surat-pernyataan/' . $file);
            if (file_exists($fullPath)) {
                $zip->addFile($fullPath, basename($fullPath));
            }
        }

        $zip->close();

        $this->saveLog('surat_pernyataan_tjsl', $id, "download dokumen Surat Pernyataan", $curUser->id);
        $this->auditCustomLog(SuratPernyataan::class, "Download", $id);

        return response()->download($zipFilePath)->deleteFileAfterSend(true);
    }

    public function editPic(Request $request, $id)
    {
        try {
            $request->validate([
                'users_pic_id' => 'required|exists:users,id',
            ]);

            $user = Auth::user();
            $suratPernyataan = SuratPernyataan::find($id);
            if (!$suratPernyataan) {
                return response()->json(['success' => false, 'message' => 'Data not found!'], 404);
            }

            $oldPic = $suratPernyataan->users;

            $suratPernyataan->users_pic_id = $request->input('users_pic_id');
            $suratPernyataan->updated_at = Carbon::now();
            $suratPernyataan->save();

            $picUser = User::find($request->input('users_pic_id'));
            $picName = $picUser ? $picUser->name : $request->input('users_pic_id');

            $newPic = $picUser;
            $sendNotification = new NotificationService();

            // send notificationFrom
            $sendNotification->sendPicChangedNotification(
                $oldPic->email,
                $suratPernyataan->proposal->no_proposal,
                $suratPernyataan->proposal->lembagaPenerimaBantuan->nama,
                $suratPernyataan->proposal->stakeholder->jenis_stakeholder->nama,
                $oldPic->name,
                $newPic->name,
                $oldPic->name,
                "Surat Pernyataan"
            );

            // send notificationTo
            $sendNotification->sendPicChangedNotification(
                $newPic->email,
                $suratPernyataan->proposal->no_proposal,
                $suratPernyataan->proposal->lembagaPenerimaBantuan->nama,
                $suratPernyataan->proposal->stakeholder->jenis_stakeholder->nama,
                $oldPic->name,
                $newPic->name,
                $newPic->name,
                "Surat Pernyataan"
            );

            $this->saveLog(
                'surat_pernyataan_tjsl',
                $id,
                "update user pic to: " . $picName,
                $user ? $user->id : null
            );

            return response()->json(['success' => true, 'message' => 'PIC berhasil diupdate.']);
        } catch (\Throwable $th) {
            Log::error('Error updating users_pic_id: ' . $th->getMessage());
            return response()->json([
                'success' => false,
                'message' => 'Failed to update PIC.',
                'error' => $th->getMessage()
            ], 500);
        }
    }

    public function refreshDetail($id)
    {
        if (empty($id)) {
            return redirect()->route("tjsl.surat-pernyataan.index");
        }

        $details = SuratPernyataan::with([
            'proposal.lembagaPenerimaBantuan',
            'proposal.assessment',
            'status',
            'users'
        ])->where("id", $id)->first();

        if (empty($details)) {
            return redirect()->route("tjsl.surat-pernyataan.index");
        }

        // Decode dokument field
        $dokuments = [];
        if (!empty($details->dokument)) {
            $decoded = json_decode($details->dokument, true);
            if (is_array($decoded)) {
                $dokuments = $decoded;
            } elseif (!empty($decoded)) {
                $dokuments = [$decoded];
            }
        }
        $details->dokuments = $dokuments;

        $details->dokuments_assesment = [$details->proposal->assessment->nama_file ?? ''];

        // Create logs
        $this->auditCustomLog(SuratPernyataan::class, "Open Detail Tab", $id);

        // Kembalikan JSON, bukan Inertia
        return response()->json([
            'success' => true,
            'details' => $details
        ]);
    }
}
