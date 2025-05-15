<?php

namespace App\Http\Controllers\TJSL\LembagaPenyalurBantuan;

use App\Domain\PUMK\LembagaPenyalur\Models\LembagaPenyalurModels;
use App\Domain\TJSL\LogHistory\Models\LogHistoryTjsl;
use App\Domain\TJSL\LogHistory\Traits\LogHistoryTjslTraits;
use App\Domain\TJSL\MasterData\Models\LembagaPenyalurPenerimaBantuanList;
use App\Domain\TJSL\MasterData\Models\MasterLembagaPenyalur;
use App\Domain\TJSL\MasterData\Models\Proposal;
use App\Domain\TJSL\MasterData\Models\ProposalLembagaPenerima;
use App\Domain\TJSL\MasterData\Models\ProposalLembagaPenyalur;
use App\Http\Controllers\Controller;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;


class IndexController extends Controller
{
    use LogHistoryTjslTraits;

    public function Index()
    {
        
        return Inertia::render('TJSL/MasterData/LembagaPenyalurBantuan/Index');
    }

    public function list(Request $request)
    {
        $query = DB::table('proposal_list_lembaga_penyalur_bantuan_tjsl as proposal')
        ->leftJoin('master_lembaga_penyalur_bantuan_tjsl as master', 'proposal.master_lembaga_penyalur_bantuan_id', '=', 'master.id')
        ->select(
            'master.nama',
            'master.alamat',
            'master.npwp',
            'proposal.nama as nama_pengusul',
            'master.nib'
        );
    $query = DB::table('proposal_list_lembaga_penyalur_bantuan_tjsl as proposal')
    ->leftJoin('master_lembaga_penyalur_bantuan_tjsl as master', 'proposal.master_lembaga_penyalur_bantuan_id', '=', 'master.id')
    ->whereNotNull('master_lembaga_penyalur_bantuan_id')
    ->select(
        'proposal.id',
        'master.nama',
        'master.alamat',
        'master.npwp',
        'proposal.nama as nama_pengusul',
        'master.nib'
    );

        // Optional: Search filter
        if ($request->has('search') && !empty($request->input("search"))) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('master.nama', 'like', "%$search%")
                ->orWhere('master.npwp', 'like', "%$search%")
                ->orWhere('proposal.nama', 'like', "%$search%")
                ->orWhere('master.nib', 'like', "%$search%");
            });
        }

        // Optional: Sort
        if ($request->has('sortColumn') && $request->has('sortOrder')) {
            $query->orderBy($request->input('sortColumn'), $request->input('sortOrder'));
        } else {
            $query->orderBy('proposal.id', 'desc');
        }

        return [
            'data' => $query->paginate($request->get('per_page', 10))
        ];
    }

    public function create()
    {
        $proposals = Proposal::join('proposal_list_lembaga_penyalur_bantuan_tjsl', 'proposal_list_lembaga_penyalur_bantuan_tjsl.proposal_id', '=', 'proposal_tjsl.id')
            ->whereNotIn('proposal_tjsl.status_id', [1,2])
            ->whereNull('proposal_list_lembaga_penyalur_bantuan_tjsl.master_lembaga_penyalur_bantuan_id')
            ->whereNull('proposal_list_lembaga_penyalur_bantuan_tjsl.deleted_at')
            ->whereNull('proposal_tjsl.deleted_at')
            ->select('proposal_tjsl.id as proposal_id', 'proposal_tjsl.nomor_proposal as nomor_proposal')
            ->get();

        foreach ($proposals as $key => $value) :

            $dataProposals[] = [
                "id" => $value->proposal_id,
                "nomor_proposal" => $value->nomor_proposal,
            ];

        endforeach;

        return Inertia::render('TJSL/MasterData/LembagaPenyalurBantuan/Create', [
            "proposals" => $dataProposals,
        ]);

    }


    public function getDataProposal(Request $request)
    {
        $proposal_id = $request->input("proposal_id");
        $proposal = Proposal::find($proposal_id);
        $stakeholder = $proposal->stakeholder;
        $proposalLembagaPenyalur = $proposal->proposalLembagaPenyalur;

        return response()->json([
            "stakeholder" => $stakeholder,
            "proposalLembagaPenyalur" => $proposalLembagaPenyalur,
        ]);
    }

    public function store(Request $request)
    {
        $proposalId   = $request->input('proposal_id');
        $formData   = $request->input('form');
        $listPenerimaBantuan = $request->input('list_penerima_bantuan');
        $status     = $request->input("status");
        $curUser    = Auth::user();

        $selectedProposal = Proposal::find($proposalId);

        $save_data = [
            'kriteria_id'           => 1,
            'nama'                  => $formData['nama_lembaga_penyalur_bantuan'],
            'email'                 => "dummy@gmail.com",
            'nib'                   => $formData['nib_lembaga_penyalur_bantuan'],
            'npwp'                  => $formData['npwp_lembaga_penyalur_bantuan'],
            'alamat'                => $formData['alamat_lembaga_penyalur_bantuan'],
            'longitude'             => 0,
            'latitude'              => 0,
            'nama_akun_rekening'    => $formData['nama_akun_rekening_lembaga_penyalur_bantuan'],
            'nama_bank'             => $formData['nama_bank_lembaga_penyalur_bantuan'],
            'nomor_rekening'        => $formData['nomor_rekening_lembaga_penyalur_bantuan'],
            'created_by'            => $curUser->id,
            'updated_by'            => $curUser->id,
            'created_at'            => Carbon::now(),
            'updated_at'            => Carbon::now(),
        ];

        DB::beginTransaction();

        try {
            // Save data
            $create = MasterLembagaPenyalur::create($save_data);
            $selectedProposal->proposalLembagaPenyalur()->update([
                'master_lembaga_penyalur_bantuan_id' => $create->id,
                'updated_by' => $curUser->id,
                'updated_at' => Carbon::now(),
            ]);

            foreach ($listPenerimaBantuan as $key => $value) :
                $dataPenerimaBantuan = [
                    "nama"                              => $value['nama_penerima_bantuan'],
                    "pic_penerima"                      => $value['pic_penerima_bantuan'],
                    "pic_kontak"                        => $value['nomor_telepon_penerima_bantuan'],
                    "alamat"                            => $value['alamat_penerima_bantuan'],
                    "longitude"                         => 0,
                    "latitude"                          => 0,
                    "wilayah_id"                        => 1,
                    "location_id"                       => 1,
                    "proposal_id"                       => $proposalId,
                    "created_by"                        => $curUser->id,
                    "updated_by"                        => $curUser->id,
                    "created_at"                        => Carbon::now(),
                    "updated_at"                        => Carbon::now(),
                ];

                $lembagaPenerimaCreated = ProposalLembagaPenerima::create($dataPenerimaBantuan);

                LembagaPenyalurPenerimaBantuanList::create([
                    'proposal_id' => $proposalId,
                    'master_lembaga_penerima_bantuan_id' => $lembagaPenerimaCreated?->id ?? null,
                    'jumlah_anggaran_bantuan' => (int) str_replace('.', '', $value['jumlah_anggaran_bantuan']),
                    'bulan_penerima_bantuan' => Carbon::parse($value['bulan_penerima_bantuan'])->format('Y-m-d'),
                    'created_by' => $curUser->id,
                    'updated_by' => $curUser->id,
                    'created_at' => Carbon::now(),
                    'updated_at' => Carbon::now(),
                ]);
            endforeach;

            // Save Log
            $saveLog = $this->saveLog('master_lembaga_penyalur_bantuan_tjsl', $create->id, "create new record status : " . $status, 1);


            DB::commit();

            return redirect()->route("tjsl.lembaga-penyalur-bantuan.index")->with('success', 'Data saved successfully!!');

        } catch (\Throwable $th) {
            DB::rollBack();

            Log::error('Error create Lembaga Penyalur Bantuan: ' . $th->getMessage());

            return redirect()->route("tjsl.lembaga-penyalur-bantuan.index")->with('error', 'Something went wrong!');
        }
    }

    public function edit($id)
    {
        if (empty($id)) return;
        $proposalLembagaPenyalur = ProposalLembagaPenyalur::find($id);


    public function detail($id)
    {
        if (empty($id)) :
            return redirect()->route("tjsl.lembaga-penyalur.index");
        endif;

        // Get Detail Penyalur
        $details = ProposalLembagaPenyalur::with('masterLembagaPenyalur','proposal')->where("id", $id)->first();
       

        if (empty($details)) :
            return redirect()->route("tjsl.lembaga-penyalur.index");
        endif;

        // Create logs
        $this->auditCustomLog(ProposalLembagaPenyalur::class, "Open Detail Tab", $id);

        return Inertia::render("TJSL/MasterData/LembagaPenyalurBantuan/Detail", [
            "details" => $details
]);
    }

    // public function edit($id)
    // {
    //     if (empty($id)) return;

    //     // Get Detail PUMK
    //     $details = ProposalLembagaPenyalur::find($id);

    //     if (empty($details)) return;

    //     // Create logs
    //     $this->auditCustomLog(ProposalLembagaPenyalur::class, "Open Edit Tab", $id);

    //     return Inertia::render("TJSL/MasterData/MemoPayung/Edit", [
    //         "details" => $details
    //     ]);
    // }

    // public function update(Request $request)
    // {
    //     $formData   = $request->input('form');
    //     $fileData   = $request->file('form');
    //     $status     = $request->input("status");
    //     $id         = $request->input("id");
    //     $curUser    = Auth::user();
    //     $fileNames = [];

    //     if (empty($formData) && empty($fileData)) return;

    //     $save_data = [
    //         'tahun'         => $formData["tahun_memo_payung"],
    //         'nomor_memo'    => $formData["nomor_memo"],
    //         'perihal_memo'  => $formData["perihal_memo"],
    //         'tanggal_memo'  => Carbon::parse($formData["tanggal_memo"])->format('Y-m-d'),
    //         'anggaran_program_tjsl' => (int) str_replace('.', '', $formData["anggaran_program_tjsl"]),
    //         'anggaran_program_bantuan_pumk' => (int) str_replace('.', '', $formData["anggaran_program_bantuan_pumk"]),
    //         'anggaran_program_bantuan_smi_berbagi' => (int) str_replace('.', '', $formData["anggaran_program_bantuan_smi_berbagi"]),
    //         'created_by'    => $curUser->id,
    //         'updated_by'    => $curUser->id,
    //         'status'        => $status,
    //         'created_at'    => Carbon::now(),
    //         'updated_at'    => Carbon::now(),
    //     ];

    //     if (!empty($fileData)):

    //         foreach ($fileData["dokumen_memo"] as $key => $value) :
    //             $fileNames[] = $value->getClientOriginalName();
    //             $path = $value->storeAs('tjsl/uploads/memo_payung_tjsl', $value->getClientOriginalName(), 'public'); // Store in the public/uploads directory
    //         endforeach;

    //         $save_data["dokument"] = json_encode($fileNames);

    //     endif;

    //     DB::beginTransaction();

    //     try {
    //         // update data
    //         $update = MemoPayung::where('id', $id)->update($save_data);

    //         $saveLog = $this->saveLog('memo_payung_tjsl', $id, "update record status : " . $status, $curUser->id);

    //         DB::commit();

    //         return redirect()->route("tjsl.memo-payung.index")->with('success', 'Data updated successfully!!');
    //     } catch (\Throwable $th) {

    //         DB::rollBack();

    //         Log::error('Error update Assessment: ' . $th->getMessage());

    //         return redirect()->route("tjsl.memo-payung.index")->with('error', 'Something went wrong!');
    //     }
    // }

    // public function getHistoryLogs($id)
    // {
    //     $query = LogHistoryTjsl::where('ids_primary_module', $id)->where("modules", "memo_payung_tjsl")->orderBy("created_at", "DESC")->get();

    //     return [
    //         'data' => $query
    //     ];
    // }

    // public function checkNomorMemoUnique(Request $request)
    // {
    //     $nomorMemo = $request->input('nomor_memo');
    //     $id = $request->input('id'); // For edit case

    //     $query = MemoPayung::where('nomor_memo', $nomorMemo);

    //     if ($id) {
    //         $query->where('id', '!=', $id);
    //     }

    //     $exists = $query->exists();

    //     return response()->json(['unique' => !$exists]);
    // }

    // public function delete($id)
    // {
    //     $checkExist = MemoPayung::find($id);

    //     if (empty($checkExist)) return;

    //     DB::beginTransaction();

    //     try {

    //         $checkExist->delete();
    //         $this->deleteLog("memo_payung_tjsl", $id);
    //         DB::commit();

    //         return true;
    //     } catch (\Throwable $th) {
    //         DB::rollBack();

    //         Log::error('Error delete Memo Payung: ' . $th->getMessage());
    //         return false;
    //     }
    // }
        $proposal = $proposalLembagaPenyalur->proposal;
        $stakeholder = $proposal->stakeholder;
        $masterLembagaPenyalur = $proposalLembagaPenyalur->masterLembagaPenyalur;
        $proposalLembagaPenerima = $proposal->proposalLembagaPenerima;
        $listPenerimaBantuan = LembagaPenyalurPenerimaBantuanList::where("proposal_id", $proposal->id)->get();


        return Inertia::render('TJSL/MasterData/LembagaPenyalurBantuan/Edit', [
            "proposals" => $proposal,
            "stakeholder" => $stakeholder,
            "masterLembagaPenyalur" => $masterLembagaPenyalur,
            "proposalLembagaPenerima" => $proposalLembagaPenerima,
            "listPenerimaBantuan" => $listPenerimaBantuan,
        ]);

    }
}
