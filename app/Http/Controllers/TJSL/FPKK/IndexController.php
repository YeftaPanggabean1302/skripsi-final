<?php

namespace App\Http\Controllers\TJSL\FPKK;

use App\Domain\TJSL\LogHistory\Traits\LogHistoryTjslTraits;
use App\Domain\TJSL\MasterData\Models\Proposal;
use App\Domain\TJSL\MasterData\Models\FPKK;
use App\Domain\TJSL\MasterData\Models\StatusTJSL;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Carbon\Carbon;
use Illuminate\Support\Facades\File;

class IndexController extends Controller
{
    use LogHistoryTjslTraits;

    public function index(Request $request)
    {
        return Inertia::render('TJSL/MasterData/FPKK/Index', [
            'active' => 'fpkk',
        ]);
    }

    public function list(Request $request)
    {
        $curUser = Auth::user();

        // Always ensure $permission is a collection
        $permission = collect();
        if (!empty($curUser) && !empty($curUser->role) && !empty($curUser->role->permissions)) {
            $permission = $curUser->role->permissions->pluck('key');
        }

        $query = FPKK::query()
            ->leftJoin('proposal_tjsl as proposal', 'fpkk_tjsl.proposal_id', '=', 'proposal.id')
            ->leftJoin('lembaga_penerima_bantuan_tjsl as lembaga', 'proposal.lembaga_penerima_bantuan_id', '=', 'lembaga.id')
            ->leftJoin('assessment_tjsl as assessment', 'proposal.id', '=', 'assessment.proposal_id')
            ->leftJoin('status_tjsl as st', 'fpkk_tjsl.status_id', '=', 'st.id')
            ->leftJoin('users as pic_smi', 'fpkk_tjsl.users_pic_id', '=', 'pic_smi.id')
            ->select(
                'fpkk_tjsl.id',
                'proposal.no_proposal',
                'proposal.tahun',
                'lembaga.nama as nama_lembaga_penerima_bantuan',
                'assessment.jumlah_bantuan_disetujui as nilai_pencairan',
                'fpkk_tjsl.nomor_fpkk',
                'fpkk_tjsl.tanggal',
                'st.status as status',
            );

        dd($query->get());

        if (!$permission->contains('tjsl-assessment-change-pic')) {
            $query->where('fpkk_tjsl.users_pic_id', $curUser->id);
        }

        if ($request->has('search') && !empty($request->input("search"))) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('proposal.tahun', 'like', '%' . $search . '%')
                    ->orWhere('proposal.no_proposal', 'like', '%' . $search . '%')
                    ->orWhere('lembaga.nama', 'like', '%' . $search . '%')
                    ->orWhere('proposal.jumlah_bantuan', 'like', '%' . $search . '%')
                    ->orWhere('assessment.jumlah_bantuan_disetujui', 'like', '%' . $search . '%')
                    ->orWhere('fpkk_tjsl.tanggal', 'like', '%' . $search . '%')
                    ->orWhere('pic_smi.name', 'like', '%' . $search . '%');
            });
        }
        // Filter by PIC
        if ($request->has('pic') && !empty($request->input('pic'))) {
            $query->where('fpkk_tjsl.users_pic_id', $request->input('pic'));
        }
        // Filter by year if provided
        if ($request->has('year') && !empty($request->input('year'))) {
            $query->where('proposal.tahun', $request->input('year'));
        }
        if ($request->has('status') && !empty($request->input('status'))) {
            $query->where('st.status', $request->input('status'));
        }

        // Sort by request if exist
        if ($request->has('sortColumn') && !empty($request->input('sortColumn'))) {
            $query->orderBy($request->input('sortColumn'), $request->input("sortOrder"));
        } else {
            $query->orderBy('fpkk_tjsl.updated_at', "DESC");
        }

        $data = $query->paginate($request->get('per_page', 10));

        return [
            'data' => $data
        ];
    }

    public function detail(Request $request, $id)
    {
        $fpkk = FPKK::with([
            'proposal.lembagaPenerimaBantuan',
            'proposal.assessment.users',
            'status',
            'usersPic',
            'termins', // <-- add this to eager load termin details
        ])->findOrFail($id);

        // Prepare detail data for frontend
        $details = [
            'id' => $fpkk->id,
            'tahun' => optional($fpkk->proposal)->tahun ?? '-',
            'no_proposal' => optional($fpkk->proposal)->no_proposal ?? '-',
            'nama_file_assessment' => optional($fpkk->proposal->assessment)->nama ?? '-',
            'nama_lembaga' => optional($fpkk->proposal->lembagaPenerimaBantuan)->nama ?? '-',
            'nilai_pencairan' => optional($fpkk->proposal->assessment)->jumlah_bantuan_disetujui ?? '-',
            'termin' => optional($fpkk->proposal->assessment)->termin_pencairan ?? '-',
            'nomor_fpkk' => $fpkk->nomor_fpkk,
            'tanggal_fpkk' => $fpkk->tanggal,
            'nama_kegiatan' => $fpkk->nama_kegiatan,
            'pic_pt_smi' => optional($fpkk->usersPic)->name ?? '-',
            'file_fpkk' => $fpkk->dokument,
            'status' => optional($fpkk->status)->status ?? '-',
        ];

        // Prepare termin detail data for TableDetail
        $termin_detail = [];
        if ($fpkk->termins && $fpkk->termins->count() > 0) {
            $termin_detail = $fpkk->termins->map(function ($item, $idx) {
                return [
                    'id' => $idx + 1,
                    'tanggal_termin' => $item->tanggal,
                    'nominal' => $item->nominal,
                ];
            })->toArray();
        }

        return Inertia::render("TJSL/MasterData/FPKK/Detail", [
            "active" => "fpkk",
            "details" => $details,
            "termin_detail" => $termin_detail,
        ]);
    }

    public function create()
    {
        // Get Proposal that has assessment (status_id = 5), and has not been used by other FPKK
        // Use chunking and select only necessary fields to optimize performance for large datasets
        $proposalOptions = [];
        Proposal::with([
            'lembagaPenerimaBantuan',
            'assessment'
        ])
            ->whereHas('assessment', function ($query) {
                $query->where('status_id', 4);
            })
            ->whereDoesntHave('fpkk')
            ->select('id', 'no_proposal', 'lembaga_penerima_bantuan_id', 'tahun')
            ->chunk(1000, function ($proposals) use (&$proposalOptions) {
                foreach ($proposals as $proposal) {
                    $namaLembaga = $proposal->lembagaPenerimaBantuan ? $proposal->lembagaPenerimaBantuan->nama : '';
                    $namaPIC = $proposal->assessment && $proposal->assessment->users
                        ? $proposal->assessment->users->name
                        : '-';
                    $proposalOptions[] = [
                        'label' => $proposal->no_proposal . ' | ' . $namaLembaga,
                        'value' => $proposal->id,
                        'data_tahun' => $proposal->tahun ?? null,
                        'data_nama_assessment' => $proposal->assessment->nama ? $proposal->assessment->nama : '-',
                        'data_nama_lembaga' => $namaLembaga,
                        'data_nilai_pencairan' => $proposal->assessment ? $proposal->assessment->jumlah_bantuan_disetujui : null,
                        'data_termin' => $proposal->assessment ? $proposal->assessment->termin_pencairan : null,
                        'data_pic_name' => $namaPIC,
                        'data_pic_id' => $proposal->assessment
                            ? $proposal->assessment->users_pic_id
                            : null,
                    ];
                }
            });

        return Inertia::render('TJSL/MasterData/FPKK/Create', [
            'active' => 'fpkk',
            'proposals' => $proposalOptions, // <-- pass proposals to page
        ]);
    }

    public function store(Request $request)
    {
        $formData = $request->input('form');
        $fileData = $request->file('form');
        $status = $request->input("status");
        $terminData = $request->input("terminData", []);
        $curUser = Auth::user();
        $statusString = StatusTJSL::find($status);
        $fileName = null;

        if (empty($formData)) {
            return back()->with('error', 'Form data is required.');
        }

        // Handle file upload
        if (!empty($fileData) && isset($fileData['dokument'])) {
            $file = $fileData['dokument'][0];
            $fileName = $file->getClientOriginalName();
            $file->storeAs('tjsl/uploads/fpkk', $fileName, 'public');
        }

        $save_data = [
            'proposal_id' => $formData['proposal_id'],
            'tahun' => $formData['tahun'],
            'nama_lembaga_penerima_bantuan' => $formData['nama_lembaga_penerima_bantuan'],
            'no_proposal' => $formData['no_proposal'],
            'nama_file_assessment' => $formData['nama_file_assessment'],
            'tanggal' => Carbon::parse($formData['tanggal_fpkk'])->format('Y-m-d'),
            'nama_kegiatan' => $formData['nama_kegiatan'],
            'nama_pic' => $formData['nama_pic'],
            'nilai_pencairan' => $formData['nilai_pencairan'],
            'termin_pencairan' => $formData['termin_pencairan'],
            'nama_file' => $formData['nama_file_fpkk'],
            'nomor_fpkk' => $formData['nomor_fpkk'],
            'users_pic_id' => $formData['users_pic_id'],
            'dokument' => $fileName,
            'status_id' => $status,
            'created_by' => $curUser->id,
            'updated_by' => $curUser->id,
            'created_at' => now(),
            'updated_at' => now(),
        ];

        DB::beginTransaction();
        try {
            // Save FPKK
            $fpkk = FPKK::create($save_data);

            // Save termin detail if provided
            if (is_array($terminData) && count($terminData) > 0) {
                foreach ($terminData as $row) {
                    $fpkk->termins()->create([
                        'fpkk_id' => $fpkk->id,
                        'tanggal' => Carbon::parse($row['tanggal_termin'])->format('Y-m-d'),
                        'nominal' => $row['nominal'],
                        'created_by' => $curUser->id,
                        'updated_by' => $curUser->id,
                    ]);
                }
            }

            $this->saveLog('fpkk_tjsl', $fpkk->id, "create new record status : " . $statusString->status, $curUser->id);

            DB::commit();
            return redirect()->route('tjsl.fpkk.index')->with('success', 'Data saved successfully!!');
        } catch (\Throwable $th) {
            DB::rollBack();
            Log::error('Error create FPKK: ' . $th->getMessage());

            return redirect()->route("tjsl.fpkk.index")->with('error', 'Something went wrong!');
        }
    }
}
