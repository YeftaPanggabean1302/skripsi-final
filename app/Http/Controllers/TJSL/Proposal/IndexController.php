<?php

namespace App\Http\Controllers\TJSL\Proposal;

use App\Domain\TJSL\MasterData\Models\Proposal as ProposalModels;
use App\Domain\TJSL\MasterData\Models\Tema;
use App\Domain\TJSL\MasterData\Models\Wilayah;
use App\Domain\TJSL\Traits\Ldap;
use App\Domain\TJSL\Traits\Proposal;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;

class IndexController extends Controller
{
    use Proposal;
    use Ldap;

    public function index()
    {

        return Inertia::render('TJSL/Proposal/Index', [
            'active' => 'proposal',
        ]);
    }

    public function list_allTask(Request $request)
    {
        $query = ProposalModels::query()
            ->select(['proposal_tjsl.id', 'tahun', 'nomor_proposal', 'pl.nama', 'judul', 'u.name as nama_pic', 'tanggal_proposal', 'st.status'])
            ->join('proposal_list_lembaga_penyalur_bantuan_tjsl as pl', 'pl.proposal_id', '=', 'proposal_tjsl.id')
            ->join('users as u', 'u.id', '=', 'proposal_tjsl.users_pic_id')
            ->join('status_tjsl as st', 'st.id', '=', 'proposal_tjsl.status_id');

        // Filter by search term if provided
        if ($request->has('search') || !empty($request->input("search"))) {

            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('nomor_proposal', 'like', '%' . $search . '%')
                    ->orWhere('pl.nama', 'like', '%' . $search . '%')
                    ->orWhere('judul', 'like', '%' . $search . '%')
                    ->orWhere('u.name', 'like', '%' . $search . '%')
                    ->orWhere('tanggal_proposal', 'like', '%' . $search . '%')
                    ->orWhere("st.status", 'like', '$' . $search . '%');
            });
        }

        // Filter by year if provided
        if ($request->has('year') && !empty($request->input('year'))) {
            $query->where('tahun', $request->input('year'));
        }

        // Filter by status if provided
        if ($request->has('status') && !empty($request->input('status'))) {
            $query->where('st.status', $request->input('status'));
        }

        // Sort by request if exist
        if ($request->has('sortColumn') && !empty($request->input('sortColumn'))) :
            $query->orderBy($request->input('sortColumn'), $request->input("sortOrder"));
        else :
            $query->orderBy('proposal_tjsl.updated_at', "DESC");
        endif;

        $data = $query->paginate($request->get('per_page', 10));

        return [
            'data' => $data
        ];
    }

    public function list_myTask(Request $request)
    {
        $query = ProposalModels::query()
            ->select(['proposal_tjsl.id', 'tahun', 'nomor_proposal', 'pl.nama', 'judul', 'u.name as nama_pic', 'tanggal_proposal', 'st.status'])
            ->join('proposal_list_lembaga_penyalur_bantuan_tjsl as pl', 'pl.proposal_id', '=', 'proposal_tjsl.id')
            ->join('users as u', 'u.id', '=', 'proposal_tjsl.users_pic_id')
            ->join('status_tjsl as st', 'st.id', '=', 'proposal_tjsl.status_id');

        // Filter by search term if provided
        if ($request->has('search') || !empty($request->input("search"))) {

            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('nomor_proposal', 'like', '%' . $search . '%')
                    ->orWhere('pl.nama', 'like', '%' . $search . '%')
                    ->orWhere('judul', 'like', '%' . $search . '%')
                    ->orWhere('u.name', 'like', '%' . $search . '%')
                    ->orWhere('tanggal_proposal', 'like', '%' . $search . '%')
                    ->orWhere("st.status", 'like', '$' . $search . '%');
            });
        }

        // Filter by year if provided
        if ($request->has('year') && !empty($request->input('year'))) {
            $query->where('tahun', $request->input('year'));
        }

        // Filter by status if provided
        if ($request->has('status') && !empty($request->input('status'))) {
            $query->where('st.status', $request->input('status'));
        }

        // Sort by request if exist
        if ($request->has('sortColumn') && !empty($request->input('sortColumn'))) :
            $query->orderBy($request->input('sortColumn'), $request->input("sortOrder"));
        else :
            $query->orderBy('proposal_tjsl.updated_at', "DESC");
        endif;

        $data = $query->paginate($request->get('per_page', 10));

        return [
            'data' => $data
        ];
    }

    public function detail($id)
    {
        return Inertia::render('TJSL/Proposal/Detail', [
            'active' => 'proposal',
        ]);
    }

    public function Edit($id)
    {
        return Inertia::render('TJSL/Proposal/Edit', [
            'active' => 'proposal',
        ]);
    }

    public function create()
    {
        // Get Wilayah List
        $wilayah = Wilayah::get(['id as value', 'nama as label'])->toArray();

        // Get Tema List
        $tema = Tema::get(['id as value', 'tema as label'])->toArray();

        $uniqueCode = $this->generateProposalCode();

        return Inertia::render('TJSL/Proposal/Create', [
            'active' => 'proposal',
            'wilayah' => $wilayah,
            'tema' => $tema,
            'curentYear' => date('Y'),
            'uniqueCode' => $uniqueCode,
        ]);
    }

    public function store(Request $request)
    {

        $forms      = $request->input('form');
        $fileData   = $request->file('form');
        $shDatas    = [];
        $propDatas  = [];
        $latestProposal = $this->generateProposalCode();

        dd($forms, $fileData);

        // Saparate data Umum / Kementerian / DPR
        if ($forms['stakeholder_pengusul'] == 'umum') :
            $shDatas = [
                "nama_yayasan_lembaga_kelompok_penyalur" => $forms['nama_yayasan_lembaga_kelompok_penyalur'],
                "nama_pic" => $forms['nama_pic'],
                "nomor_kontak_pic" => $forms['nomor_kontak_pic'],
            ];
        endif;

        if ($forms['stakeholder_pengusul'] == 'kementerian') :
            $shDatas = [
                "kementerian" => $forms['kementerian'],
                "nama_pic_kementerian" => $forms['nama_pic_kementerian'],
                "nomor_kontak_kementerian" => $forms['nomor_kontak_kementerian'],
            ];
        endif;

        if ($forms['stakeholder_pengusul'] == 'dpr') :
            $shDatas = [
                "komisi" => $forms['komisi'],
                "nama_anggota_pengusul" => $forms['nama_anggota_pengusul'],
                "fraksi" => $forms['fraksi'],
                "nama_lembaga_penyalur" => $forms['nama_lembaga_penyalur'],
                "nama_pic_dpr" => $forms['nama_pic_dpr'],
                "nomor_kontak_pic_dpr" => $forms['nomor_kontak_pic_dpr'],
            ];
        endif;

        // Prepare Stakeholder data
        $stakeholder = [
            "id" => 0,
            "jenis" => $forms['stakeholder_pengusul'],
            "data" => $shDatas
        ];

        // Prepare Proposal data
        $propDatas = [
            "nomor_proposal"            => $latestProposal,
            "tahun"                     => $forms['tahun'],
            "status_proposal_id"        => 3, // 3 = Diproses (status_tjsl)
            "status_tanda_tangan_id"    => 0,
            "judul"                     => $forms['judul'],
            "tema_id"                   => $forms['tema_proposal'],
            "tanggal_proposal"          => $forms['tanggal_proposal'],
            "deskripsi"                 => $forms['deskripsi'],
            "wilayah_id"                => $forms['wilayah'],
            "users_pic_id"              => $forms['pic'],
            "stakeholder_id"            => 0,
            "dokumen"                   => $forms['dokumen'],
        ];

        dd($stakeholder, $forms);
    }

    public function getStakeHolderList($jenis)
    {
        return [];
    }

    public function getLembagaPenyalurBantuan(Request $request)
    {
        return [];
    }

    public function getLembagaPenerimaBantuan()
    {
        return [];
    }

    public function getLdapUser(Request $request)
    {
        $q = $request->query('q');
        return $this->searchEmail($q);
    }
}
