<?php

namespace App\Http\Controllers\TJSL\Proposal;

use App\Domain\Common\Models\MaxFlowUser;
use App\Domain\IAM\Models\User;
use App\Domain\PUMK\MasterData\Traits\NumbersFormat;
use App\Domain\TJSL\LogHistory\Models\LogHistoryTjsl;
use App\Domain\TJSL\LogHistory\Traits\LogHistoryTjslTraits;
use App\Domain\TJSL\MasterData\Models\JenisStakeholder;
use App\Domain\TJSL\MasterData\Models\LembagaPenerimaBantuan;
use App\Domain\TJSL\MasterData\Models\Proposal as ProposalModels;
use App\Domain\TJSL\MasterData\Models\Stakeholder;
use App\Domain\TJSL\MasterData\Models\StatusTJSL;
use App\Domain\TJSL\MasterData\Models\Tema;
use App\Domain\TJSL\MasterData\Models\Wilayah;
use App\Domain\TJSL\Traits\Ldap;
use App\Domain\TJSL\Traits\Proposal;
use App\Http\Controllers\Controller;
use App\Services\NotificationService;
use App\Services\TJSL\ChangePICNotification;
use App\Services\TJSL\ProposalApprovalNotificationService;
use App\Services\TJSL\NewProposalNotification;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;
use ZipArchive;
use Illuminate\Support\Facades\File;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Support\Facades\Storage;

class IndexController extends Controller
{
    use Proposal;
    use Ldap;
    use LogHistoryTjslTraits;
    use NumbersFormat;

    public function index()
    {
        return Inertia::render('TJSL/Proposal/Index', [
            'active' => 'proposal',
        ]);
    }

    public function indexViewOnly()
    {
        return Inertia::render('TJSL/Proposal/ViewOnly/Index', [
            'active' => 'proposal',
        ]);
    }

    public function index_view()
    {
        return Inertia::render('TJSL/Proposal/IndexView', [
            'active' => 'proposal',
        ]);
    }

    public function list_allTask(Request $request)
    {
        $query = ProposalModels::query()
            ->select(['proposal_tjsl.id', 'tahun', 'no_proposal as nomor_proposal', 'pl.nama', 'judul', 'u.name as nama_pic', 'tanggal_proposal', 'st.status'])
            ->leftJoin('lembaga_penerima_bantuan_tjsl as pl', 'pl.id', '=', 'proposal_tjsl.lembaga_penerima_bantuan_id')
            ->leftJoin('users as u', 'u.id', '=', 'proposal_tjsl.users_pic_id')
            ->leftJoin('status_tjsl as st', 'st.id', '=', 'proposal_tjsl.status_proposal_id');

        // Restrict LPB visibility
        if (Auth::user()->role?->key === 'lembaga-penerima-bantuan') {
            $query->where('proposal_tjsl.lembaga_penerima_bantuan_id', Auth::user()->beneficiary_id);
        }

        // Filter by search term if provided
        if ($request->has('search') || !empty($request->input("search"))) {

            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('no_proposal', 'like', '%' . $search . '%')
                    ->orWhere('pl.nama', 'like', '%' . $search . '%')
                    ->orWhere('judul', 'like', '%' . $search . '%')
                    ->orWhere('u.name', 'like', '%' . $search . '%')
                    ->orWhere(DB::raw("FORMAT(tanggal_proposal, 'dd/MM/yyyy')"), 'like', "%$search%")
                    ->orWhere("st.status", 'like', '%' . $search . '%');
            });
        }

        // Filter by year if provided
        if ($request->has('year') && !empty($request->input('year'))) {
            $query->where('tahun', $request->input('year'));
        }

        // Filter by status if provided
        if ($request->has('status') && !empty($request->input('status'))) {
            $query->where('proposal_tjsl.status_proposal_id', $request->input('status'));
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
            ->select(['proposal_tjsl.id', 'tahun', 'no_proposal as nomor_proposal', 'pl.nama', 'judul', 'u.name as nama_pic', 'tanggal_proposal', 'st.status'])
            ->leftJoin('lembaga_penerima_bantuan_tjsl as pl', 'pl.id', '=', 'proposal_tjsl.lembaga_penerima_bantuan_id')
            ->leftJoin('users as u', 'u.id', '=', 'proposal_tjsl.users_pic_id')
            ->leftJoin('status_tjsl as st', 'st.id', '=', 'proposal_tjsl.status_proposal_id');

        // Restrict LPB visibility
        if (Auth::user()->role?->key === 'lembaga-penerima-bantuan') {
            $query->where('proposal_tjsl.lembaga_penerima_bantuan_id', Auth::user()->beneficiary_id);
        }

        // Filter by search term if provided
        if ($request->has('search') || !empty($request->input("search"))) {

            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('no_proposal', 'like', '%' . $search . '%')
                    ->orWhere('pl.nama', 'like', '%' . $search . '%')
                    ->orWhere('judul', 'like', '%' . $search . '%')
                    ->orWhere('u.name', 'like', '%' . $search . '%')
                    ->orWhere(DB::raw("FORMAT(tanggal_proposal, 'dd/MM/yyyy')"), 'like', "%$search%")
                    ->orWhere("st.status", 'like', '%' . $search . '%');
            });
        }

        // Filter by year if provided
        if ($request->has('year') && !empty($request->input('year'))) {
            $query->where('tahun', $request->input('year'));
        }

        // Filter by status if provided
        if ($request->has('status') && !empty($request->input('status'))) {
            $query->where('proposal_tjsl.status_proposal_id', $request->input('status'));
        }

        // Sort by request if exist
        if ($request->has('sortColumn') && !empty($request->input('sortColumn'))) :
            $query->orderBy($request->input('sortColumn'), $request->input("sortOrder"));
        else :
            $query->orderBy('proposal_tjsl.updated_at', "DESC");
        endif;

        $data = $query->where('users_pic_id', Auth::user()->id)->paginate($request->get('per_page', 10));

        return [
            'data' => $data
        ];
    }

    public function list_view(Request $request)
    {
        // Check if the user is authenticated
        $user = Auth::user();
        // Always ensure $permission is a collection
        $permission = collect();

        if (!empty($user) && !empty($user->role) && !empty($user->role->permissions)) {
            $permission = $user->role->permissions->pluck('key');
        }

        $statusDitolak = StatusTJSL::where('status', 'Ditolak')->first();

        $query = ProposalModels::query()
            ->select([
                'proposal_tjsl.id',
                'tahun',
                'no_proposal as nomor_proposal',
                'pl.nama',
                'judul',
                'u.name as nama_pic',
                'tanggal_proposal',
                'st.status',
                // Add status_tanda_tangan_id if user has signature permission
                DB::raw(
                    $permission->contains('tjsl-proposal-signature')
                        ? 'proposal_tjsl.status_tanda_tangan_id'
                        : 'NULL as status_tanda_tangan_id'
                )
            ])
            ->leftJoin('lembaga_penerima_bantuan_tjsl as pl', 'pl.id', '=', 'proposal_tjsl.lembaga_penerima_bantuan_id')
            ->leftJoin('users as u', 'u.id', '=', 'proposal_tjsl.users_pic_id')
            ->leftJoin('status_tjsl as st', 'st.id', '=', 'proposal_tjsl.status_proposal_id');

        // Restrict LPB visibility
        if (Auth::user()->role?->key === 'lembaga-penerima-bantuan') {
            $query->where('proposal_tjsl.lembaga_penerima_bantuan_id', Auth::user()->beneficiary_id);
        }

        // Filter by permission
        if (empty($request->input('status')) && $permission->isNotEmpty() && $permission->contains('tjsl-proposal-signature')) {
            $query->where('proposal_tjsl.status_proposal_id', $statusDitolak->id);
        }

        if (empty($request->input('status')) && $permission->isNotEmpty() && $permission->contains('tjsl-proposal-approve')) {
            $query->whereIn('proposal_tjsl.status_proposal_id', [3, 5, 6, 18]); // For approval including Revisi
        }

        // Filter by search term if provided
        if ($request->has('search') || !empty($request->input("search"))) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('no_proposal', 'like', '%' . $search . '%')
                    ->orWhere('pl.nama', 'like', '%' . $search . '%')
                    ->orWhere('judul', 'like', '%' . $search . '%')
                    ->orWhere('u.name', 'like', '%' . $search . '%')
                    ->orWhere(DB::raw("FORMAT(tanggal_proposal, 'dd/MM/yyyy')"), 'like', "%$search%")
                    ->orWhere("st.status", 'like', '%' . $search . '%');
            });
        }

        // Filter pic
        if ($request->has('pic') && !empty($request->input("pic"))) {
            $pic = $request->input('pic');
            $query->where('proposal_tjsl.users_pic_id', $pic);
        }

        // Filter by year if provided
        if ($request->has('year') && !empty($request->input('year'))) {
            $query->where('tahun', $request->input('year'));
        }

        // Filter by status if provided (override only if no permission filter above)
        if ($request->has('status') && !empty($request->input('status'))) {

            if ($permission->contains('tjsl-proposal-approve')):

                $query->where('proposal_tjsl.status_proposal_id', $request->input('status'));
            else :
                $status = ($request->input('status') == 11) ? 0 : $request->input('status');

                // If user has signature permission, filter by status_tanda_tangan_id
                $query->where('proposal_tjsl.status_tanda_tangan_id', $status)
                    ->where('proposal_tjsl.status_proposal_id', $statusDitolak->id);
            endif;
        }

        // Sort by request if exist
        if ($request->has('sortColumn') && !empty($request->input('sortColumn'))) :

            if ($request->input('sortColumn') == 'status') :
                if ($permission->contains('tjsl-proposal-signature')):
                    $query->orderBy('proposal_tjsl.status_tanda_tangan_id', $request->input("sortOrder"));
                else :
                    $query->orderBy('proposal_tjsl.status_proposal_id', $request->input("sortOrder"));
                endif;
            else :
                $query->orderBy($request->input('sortColumn'), $request->input("sortOrder"));
            endif;

        else :
            $query->orderBy('proposal_tjsl.updated_at', "DESC");
        endif;

        $data = $query->paginate($request->get('per_page', 10));

        // Change status value if needed
        if ($permission->contains('tjsl-proposal-approve')) {
            $data->getCollection()->transform(function ($item) {
                if ($item->status === 'Diproses') {
                    $item->status = 'Menunggu Persetujuan';
                }
                return $item;
            });
        }

        // For signature permission, adjust status if status_tanda_tangan_id == 0
        if ($permission->contains('tjsl-proposal-signature')) {
            $data->getCollection()->transform(function ($item) {
                if (isset($item->status_tanda_tangan_id) && $item->status_tanda_tangan_id == 0) {
                    $item->status = 'Menunggu Tanda Tangan';
                } else {
                    $item->status = 'Sudah Di Tanda Tangan';
                }
                return $item;
            });
        }

        return [
            'data' => $data
        ];
    }

    public function listViewOnly(Request $request)
    {
        // Check if the user is authenticated
        $user = Auth::user();
        // Always ensure $permission is a collection
        $permission = collect();

        if (!empty($user) && !empty($user->role) && !empty($user->role->permissions)) {
            $permission = $user->role->permissions->pluck('key');
        }

        $query = ProposalModels::query()
            ->select([
                'proposal_tjsl.id',
                'tahun',
                'no_proposal as nomor_proposal',
                'pl.nama',
                'judul',
                'u.name as nama_pic',
                'tanggal_proposal',
                'st.status',
                // Add status_tanda_tangan_id if user has signature permission
                DB::raw(
                    $permission->contains('tjsl-proposal-signature')
                        ? 'proposal_tjsl.status_tanda_tangan_id'
                        : 'NULL as status_tanda_tangan_id'
                )
            ])
            ->leftJoin('lembaga_penerima_bantuan_tjsl as pl', 'pl.id', '=', 'proposal_tjsl.lembaga_penerima_bantuan_id')
            ->leftJoin('users as u', 'u.id', '=', 'proposal_tjsl.users_pic_id')
            ->leftJoin('status_tjsl as st', 'st.id', '=', 'proposal_tjsl.status_proposal_id')
            ->whereIn('st.status', ['Disetujui', 'Ditolak', 'Diproses', 'Revisi']);

        // Restrict LPB visibility
        if (Auth::user()->role?->key === 'lembaga-penerima-bantuan') {
            $query->where('proposal_tjsl.lembaga_penerima_bantuan_id', Auth::user()->beneficiary_id);
        }

        // Filter by permission
        if (empty($request->input('status')) && $permission->isNotEmpty() && $permission->contains('tjsl-proposal-signature')) {
            $query->whereIn('proposal_tjsl.status_proposal_id', [3, 5, 6]); // Ditolak
        }

        if (empty($request->input('status')) && $permission->isNotEmpty() && $permission->contains('tjsl-proposal-approve')) {
            $query->whereIn('proposal_tjsl.status_proposal_id', [3, 5, 6, 18]); // For approval including Revisi
        }

        // Filter by search term if provided
        if ($request->has('search') || !empty($request->input("search"))) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('no_proposal', 'like', '%' . $search . '%')
                    ->orWhere('pl.nama', 'like', '%' . $search . '%')
                    ->orWhere('judul', 'like', '%' . $search . '%')
                    ->orWhere('u.name', 'like', '%' . $search . '%')
                    ->orWhere(DB::raw("FORMAT(tanggal_proposal, 'dd/MM/yyyy')"), 'like', "%$search%")
                    ->orWhere("st.status", 'like', '%' . $search . '%');
            });
        }

        // Filter pic
        if ($request->has('pic') && !empty($request->input("pic"))) {
            $pic = $request->input('pic');
            $query->where('proposal_tjsl.users_pic_id', $pic);
        }

        // Filter by year if provided
        if ($request->has('year') && !empty($request->input('year'))) {
            $query->where('tahun', $request->input('year'));
        }

        if ($request->has('custom') && !empty($request->input('custom'))) {
            // Allow filtering by status name (case-insensitive)
            $statusInput = $request->input('custom');
            $query->whereHas('Status', function ($q) use ($statusInput) {
                $q->whereRaw('LOWER(status) LIKE ?', ['%' . strtolower($statusInput) . '%']);
            });
        }

        // Filter by status if provided (override only if no permission filter above)
        if ($request->has('status') && !empty($request->input('status'))) {

            if ($permission->contains('tjsl-proposal-approve')):

                $query->where('proposal_tjsl.status_proposal_id', $request->input('status'));
            else :
                $status = ($request->input('status') == 11) ? 0 : $request->input('status');

                // If user has signature permission, filter by status_tanda_tangan_id
                $query->where('proposal_tjsl.status_tanda_tangan_id', $status);
            endif;
        }

        // Sort by request if exist
        if ($request->has('sortColumn') && !empty($request->input('sortColumn'))) :

            if ($request->input('sortColumn') == 'status') :
                if ($permission->contains('tjsl-proposal-signature')):
                    $query->orderBy('proposal_tjsl.status_proposal_id', $request->input("sortOrder"));
                else :
                    $query->orderBy('proposal_tjsl.status_proposal_id', $request->input("sortOrder"));
                endif;
            else :
                $query->orderBy($request->input('sortColumn'), $request->input("sortOrder"));
            endif;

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
        $proposal = ProposalModels::find($id);

        if (!$proposal) {
            return redirect()->route('tjsl.proposal.index')->with('error', 'Proposal not found.');
        }

        // Restrict LPB access
        if (Auth::user()->role?->key === 'lembaga-penerima-bantuan' && $proposal->lembaga_penerima_bantuan_id !== Auth::user()->beneficiary_id) {
            return redirect()->route('tjsl.lpb-portal.dashboard')->with('error', 'Unauthorized access to proposal.');
        }

        $jenisStakeholder = $proposal->stakeholder->jenis_stakeholder->nama ?? '';
        $jenisStakeholderId = $proposal->stakeholder->jenis_stakeholder_id ?? null;
        $stakeholder = $proposal->stakeholder;

        // Map stakeholder fields according to Create.tsx
        $stakeholder_section = [];
        switch ((string)$jenisStakeholderId) {
            case '1': // DPR
                $stakeholder_section = [
                    'stakeholder' => $jenisStakeholder, // <-- add this line
                    'nama_pengusul' => $stakeholder->nama_pengusul ?? '',
                    'komisi' => $stakeholder->komisi ?? '',
                    'nama_partai' => $stakeholder->partai->nama ?? '',
                    'nama_narahubung' => $stakeholder->nama_narahubung ?? '',
                    'nomor_kontak_narahubung' => $stakeholder->nomor_kontak_narahubung ?? '',
                    'email' => $stakeholder->email_narahubung ?? '',
                ];
                break;
            case '2': // DPD
                $stakeholder_section = [
                    'stakeholder' => $jenisStakeholder,
                    'nama_wilayah' => $stakeholder->nama_wilayah ?? '',
                    'nama_pengusul' => $stakeholder->nama_pengusul ?? '',
                    'nama_partai' => $stakeholder->partai->nama ?? '',
                    'nama_narahubung' => $stakeholder->nama_narahubung ?? '',
                    'nomor_kontak_narahubung' => $stakeholder->nomor_kontak_narahubung ?? '',
                    'email' => $stakeholder->email_narahubung ?? '',
                ];
                break;
            case '3': // Kemenkeu
                $stakeholder_section = [
                    'stakeholder' => $jenisStakeholder,
                    'nama_pengusul_kemenkeu' => $stakeholder->nama_pengusul ?? '',
                    'nama_jabatan' => $stakeholder->jabatan ?? '',
                    'nama_narahubung' => $stakeholder->nama_narahubung ?? '',
                    'nomor_kontak_narahubung' => $stakeholder->nomor_kontak_narahubung ?? '',
                    'email' => $stakeholder->email_narahubung ?? '',
                ];
                break;
            case '4': // Lembaga Pemerintah
                $stakeholder_section = [
                    'stakeholder' => $jenisStakeholder,
                    'nama_lembaga' => $stakeholder->nama_lembaga ?? '',
                    'nama_pengusul' => $stakeholder->nama_pengusul ?? '',
                    'nama_narahubung' => $stakeholder->nama_narahubung ?? '',
                    'nomor_kontak_narahubung' => $stakeholder->nomor_kontak_narahubung ?? '',
                    'email' => $stakeholder->email_narahubung ?? '',
                ];
                break;
            case '5': // PEMDA
                $stakeholder_section = [
                    'stakeholder' => $jenisStakeholder,
                    'pemerintah_daerah' => $stakeholder->nama_pemda ?? '',
                    'nama_pengusul' => $stakeholder->nama_pengusul ?? '',
                    'jabatan' => $stakeholder->jabatan ?? '',
                    'nama_narahubung' => $stakeholder->nama_narahubung ?? '',
                    'nomor_kontak_narahubung' => $stakeholder->nomor_kontak_narahubung ?? '',
                    'email' => $stakeholder->email_narahubung ?? '',
                ];
                break;
            case '6': // Lembaga Pendidikan
                $stakeholder_section = [
                    'stakeholder' => $jenisStakeholder,
                    'nama_lembaga' => $stakeholder->nama_lembaga ?? '',
                    'nama_narahubung' => $stakeholder->nama_narahubung ?? '',
                    'nomor_kontak_narahubung' => $stakeholder->nomor_kontak_narahubung ?? '',
                    'email' => $stakeholder->email_narahubung ?? '',
                ];
                break;
            case '7': // NGO/Yayasan
                $stakeholder_section = [
                    'stakeholder' => $jenisStakeholder,
                    'nama_lembaga' => $stakeholder->nama_lembaga ?? '',
                    'nama_narahubung' => $stakeholder->nama_narahubung ?? '',
                    'nomor_kontak_narahubung' => $stakeholder->nomor_kontak_narahubung ?? '',
                    'email' => $stakeholder->email_narahubung ?? '',
                ];
                break;
            case '8': // Internal
                $stakeholder_section = [
                    'stakeholder' => $jenisStakeholder,
                    'nama_pengusul' => $stakeholder->nama_pengusul ?? '',
                    'jabatan' => $stakeholder->jabatan ?? '',
                    'nama_narahubung' => $stakeholder->nama_narahubung ?? '',
                    'nomor_kontak_narahubung' => $stakeholder->nomor_kontak_narahubung ?? '',
                    'email' => $stakeholder->email_narahubung ?? '',
                ];
                break;
            default: // Lainnya
                $stakeholder_section = [
                    'stakeholder' => $jenisStakeholder,
                    'nama_pengusul' => $stakeholder->nama_pengusul ?? '',
                    'nama_narahubung' => $stakeholder->nama_narahubung ?? '',
                    'nomor_kontak_narahubung' => $stakeholder->nomor_kontak_narahubung ?? '',
                    'email' => $stakeholder->email_narahubung ?? '',
                ];
                break;
        }

        // Add: Map Lembaga Penerima Bantuan section for frontend
        $lembagaPenerima = $proposal->lembagaPenerimaBantuan;
        $lembaga_penerima_section = [
            'nama_lembaga_penerima_bantuan' => $lembagaPenerima->nama ?? '',
            'nama_pengusul' => $lembagaPenerima->nama_pic ?? '',
            'email_lembaga_penyalur_bantuan' => $lembagaPenerima->email ?? '',
            'alamat' => $lembagaPenerima->alamat ?? '',
            'npwp_lembaga_penyalur_bantuan' => $lembagaPenerima->npwp ?? '',
            'nib_lembaga_penyalur_bantuan' => $lembagaPenerima->nib ?? '',
        ];

        // Add: jumlah_bantuan_diajukan for proposalData
        $jumlah_bantuan_diajukan = $proposal->jumlah_bantuan ?? '';

        $dokumenList = [];
        if ($proposal->dokument) {
            foreach (json_decode($proposal->dokument) as $doc) {
                $dokumenList[] = [
                    'name' => $doc,
                    'url' => Storage::url('tjsl/uploads/proposal/' . $doc)
                ];
            }
        }

        $render = [
            "id" => $proposal->id,
            "status" => $proposal->Status->status,
            "stakeholder" => $jenisStakeholder,
            "stakeholder_section" => $stakeholder_section,
            "nomor_proposal" => $proposal->no_proposal,
            "tahun_proposal" => $proposal->tahun,
            "judul_proposal" => $proposal->judul,
            "tema_proposal" => $proposal->tema->tema ?? '',
            "deskripsi_proposal" => $proposal->deskripsi,
            "wilayah" => $proposal->Wilayah->nama ?? '',
            "jumlah_penerima_bantuan" => $proposal->jumlah_penerima_bantuan,
            "email_pic" => $proposal->users->email,
            "nama_pic_pt_smi" => $proposal->users->name,
            "dokument" => $dokumenList,
            // "dokument" => (empty($proposal->dokument)) ? "" : implode(";", json_decode($proposal->dokument)),
            "tanggal_proposal" => Carbon::parse($proposal->tanggal_proposal)->format('d-m-Y'),
            "users_pic_id" => $proposal->users_pic_id,
            "financial_pic_id" => $proposal->financial_pic_id,
            "nama_financial_pic" => $proposal->financialPic->name ?? '-',
            "nama_lembaga_penerima_bantuan" => $proposal->lembagaPenerimaBantuan->nama ?? '',
            "email_lembaga_penerima_bantuan" => $proposal->lembagaPenerimaBantuan->email ?? '',
            "program_kegiatan" => $proposal->program_kegiatan ?? '',
            "lembaga_penerima_section" => $lembaga_penerima_section,
            "jumlah_bantuan_diajukan" => $this->formatRupiah($jumlah_bantuan_diajukan),
            "dokumen_penolakan" => 'Surat_Penolakan_' . ($proposal->lembagaPenerimaBantuan->nama ?? 'proposal') . '.pdf'
        ];

        // Get Financial PIC options (Staff DAA)
        $financialPicOptions = User::whereHas('role', function($q) {
            $q->where('key', 'staff-daa');
        })->get()->map(function($user) {
            return [
                'value' => $user->id,
                'label' => $user->name
            ];
        });

        return Inertia::render('TJSL/Proposal/Detail', [
            'active'      => 'proposal',
            'proposal'    => $render,
            'financialPicOptions' => $financialPicOptions,
        ]);
    }

    public function detailViewOnly($id)
    {
        $proposal = ProposalModels::find($id);

        if (!$proposal) {
            return redirect()->route('tjsl.proposal-view.index')->with('error', 'Proposal not found.');
        }

        // Restrict LPB access
        if (Auth::user()->role?->key === 'lembaga-penerima-bantuan' && $proposal->lembaga_penerima_bantuan_id !== Auth::user()->beneficiary_id) {
            return redirect()->route('tjsl.lpb-portal.dashboard')->with('error', 'Unauthorized access to proposal.');
        }

        $jenisStakeholder = $proposal->stakeholder->jenis_stakeholder->nama ?? '';
        $jenisStakeholderId = $proposal->stakeholder->jenis_stakeholder_id ?? null;
        $stakeholder = $proposal->stakeholder;

        // Map stakeholder fields according to Create.tsx
        $stakeholder_section = [];
        switch ((string)$jenisStakeholderId) {
            case '1': // DPR
                $stakeholder_section = [
                    'stakeholder' => $jenisStakeholder, // <-- add this line
                    'nama_pengusul' => $stakeholder->nama_pengusul ?? '',
                    'komisi' => $stakeholder->komisi ?? '',
                    'nama_partai' => $stakeholder->partai->nama ?? '',
                    'nama_narahubung' => $stakeholder->nama_narahubung ?? '',
                    'nomor_kontak_narahubung' => $stakeholder->nomor_kontak_narahubung ?? '',
                    'email' => $stakeholder->email_narahubung ?? '',
                ];
                break;
            case '2': // DPD
                $stakeholder_section = [
                    'stakeholder' => $jenisStakeholder,
                    'nama_wilayah' => $stakeholder->nama_wilayah ?? '',
                    'nama_pengusul' => $stakeholder->nama_pengusul ?? '',
                    'nama_partai' => $stakeholder->partai->nama ?? '',
                    'nama_narahubung' => $stakeholder->nama_narahubung ?? '',
                    'nomor_kontak_narahubung' => $stakeholder->nomor_kontak_narahubung ?? '',
                    'email' => $stakeholder->email_narahubung ?? '',
                ];
                break;
            case '3': // Kemenkeu
                $stakeholder_section = [
                    'stakeholder' => $jenisStakeholder,
                    'nama_pengusul_kemenkeu' => $stakeholder->nama_pengusul ?? '',
                    'nama_jabatan' => $stakeholder->jabatan ?? '',
                    'nama_narahubung' => $stakeholder->nama_narahubung ?? '',
                    'nomor_kontak_narahubung' => $stakeholder->nomor_kontak_narahubung ?? '',
                    'email' => $stakeholder->email_narahubung ?? '',
                ];
                break;
            case '4': // Lembaga Pemerintah
                $stakeholder_section = [
                    'stakeholder' => $jenisStakeholder,
                    'nama_lembaga' => $stakeholder->nama_lembaga ?? '',
                    'nama_pengusul' => $stakeholder->nama_pengusul ?? '',
                    'nama_narahubung' => $stakeholder->nama_narahubung ?? '',
                    'nomor_kontak_narahubung' => $stakeholder->nomor_kontak_narahubung ?? '',
                    'email' => $stakeholder->email_narahubung ?? '',
                ];
                break;
            case '5': // PEMDA
                $stakeholder_section = [
                    'stakeholder' => $jenisStakeholder,
                    'pemerintah_daerah' => $stakeholder->nama_pemda ?? '',
                    'nama_pengusul' => $stakeholder->nama_pengusul ?? '',
                    'jabatan' => $stakeholder->jabatan ?? '',
                    'nama_narahubung' => $stakeholder->nama_narahubung ?? '',
                    'nomor_kontak_narahubung' => $stakeholder->nomor_kontak_narahubung ?? '',
                    'email' => $stakeholder->email_narahubung ?? '',
                ];
                break;
            case '6': // Lembaga Pendidikan
                $stakeholder_section = [
                    'stakeholder' => $jenisStakeholder,
                    'nama_lembaga' => $stakeholder->nama_lembaga ?? '',
                    'nama_narahubung' => $stakeholder->nama_narahubung ?? '',
                    'nomor_kontak_narahubung' => $stakeholder->nomor_kontak_narahubung ?? '',
                    'email' => $stakeholder->email_narahubung ?? '',
                ];
                break;
            case '7': // NGO/Yayasan
                $stakeholder_section = [
                    'stakeholder' => $jenisStakeholder,
                    'nama_lembaga' => $stakeholder->nama_lembaga ?? '',
                    'nama_narahubung' => $stakeholder->nama_narahubung ?? '',
                    'nomor_kontak_narahubung' => $stakeholder->nomor_kontak_narahubung ?? '',
                    'email' => $stakeholder->email_narahubung ?? '',
                ];
                break;
            case '8': // Internal
                $stakeholder_section = [
                    'stakeholder' => $jenisStakeholder,
                    'nama_pengusul' => $stakeholder->nama_pengusul ?? '',
                    'jabatan' => $stakeholder->jabatan ?? '',
                    'nama_narahubung' => $stakeholder->nama_narahubung ?? '',
                    'nomor_kontak_narahubung' => $stakeholder->nomor_kontak_narahubung ?? '',
                    'email' => $stakeholder->email_narahubung ?? '',
                ];
                break;
            default: // Lainnya
                $stakeholder_section = [
                    'stakeholder' => $jenisStakeholder,
                    'nama_pengusul' => $stakeholder->nama_pengusul ?? '',
                    'nama_narahubung' => $stakeholder->nama_narahubung ?? '',
                    'nomor_kontak_narahubung' => $stakeholder->nomor_kontak_narahubung ?? '',
                    'email' => $stakeholder->email_narahubung ?? '',
                ];
                break;
        }

        // Add: Map Lembaga Penerima Bantuan section for frontend
        $lembagaPenerima = $proposal->lembagaPenerimaBantuan;
        $lembaga_penerima_section = [
            'nama_lembaga_penerima_bantuan' => $lembagaPenerima->nama ?? '',
            'nama_pengusul' => $lembagaPenerima->nama_pic ?? '',
            'email_lembaga_penyalur_bantuan' => $lembagaPenerima->email ?? '',
            'alamat' => $lembagaPenerima->alamat ?? '',
            'npwp_lembaga_penyalur_bantuan' => $lembagaPenerima->npwp ?? '',
            'nib_lembaga_penyalur_bantuan' => $lembagaPenerima->nib ?? '',
        ];

        // Add: jumlah_bantuan_diajukan for proposalData
        $jumlah_bantuan_diajukan = $proposal->jumlah_bantuan ?? '';

        $dokumenList = [];
        if ($proposal->dokument) {
            foreach (json_decode($proposal->dokument) as $doc) {
                $dokumenList[] = [
                    'name' => $doc,
                    'url' => Storage::url('tjsl/uploads/proposal/' . $doc)
                ];
            }
        }

        $render = [
            "id" => $proposal->id,
            "status" => $proposal->Status->status,
            "stakeholder" => $jenisStakeholder,
            "stakeholder_section" => $stakeholder_section,
            "nomor_proposal" => $proposal->no_proposal,
            "tahun_proposal" => $proposal->tahun,
            "judul_proposal" => $proposal->judul,
            "tema_proposal" => $proposal->tema->tema ?? '',
            "deskripsi_proposal" => $proposal->deskripsi,
            "wilayah" => $proposal->Wilayah->nama ?? '',
            "jumlah_penerima_bantuan" => $proposal->jumlah_penerima_bantuan,
            "email_pic" => $proposal->users->email,
            "nama_pic_pt_smi" => $proposal->users->name,
            "dokument" => $dokumenList,
            // "dokument" => (empty($proposal->dokument)) ? "" : implode(";", json_decode($proposal->dokument)),
            "tanggal_proposal" => Carbon::parse($proposal->tanggal_proposal)->format('d-m-Y'),
            "users_pic_id" => $proposal->users_pic_id,
            "nama_lembaga_penerima_bantuan" => $proposal->lembagaPenerimaBantuan->nama ?? '',
            "email_lembaga_penerima_bantuan" => $proposal->lembagaPenerimaBantuan->email ?? '',
            "program_kegiatan" => $proposal->program_kegiatan ?? '',
            "lembaga_penerima_section" => $lembaga_penerima_section,
            "jumlah_bantuan_diajukan" => $this->formatRupiah($jumlah_bantuan_diajukan),
            "dokumen_penolakan" => 'Surat_Penolakan_' . ($proposal->lembagaPenerimaBantuan->nama ?? 'proposal') . '.pdf',
            "file_surat_pernyataan" => $proposal->file_surat_pernyataan ? [
                'name' => $proposal->file_surat_pernyataan,
                'url' => Storage::url('tjsl/uploads/proposal/' . $proposal->file_surat_pernyataan)
            ] : null,
            "file_pks" => $proposal->file_pks ? [
                'name' => $proposal->file_pks,
                'url' => Storage::url('tjsl/uploads/proposal/' . $proposal->file_pks)
            ] : null,
        ];

        return Inertia::render('TJSL/Proposal/ViewOnly/Detail', [
            'active'      => 'proposal',
            'proposal'    => $render,
        ]);
    }

    public function detail_view($id)
    {
        $proposal = ProposalModels::find($id);

        if (!$proposal) {
            return redirect()->route('tjsl.proposal.index')->with('error', 'Proposal not found.');
        }

        // Restrict LPB access
        if (Auth::user()->role?->key === 'lembaga-penerima-bantuan' && $proposal->lembaga_penerima_bantuan_id !== Auth::user()->beneficiary_id) {
            return redirect()->route('tjsl.lpb-portal.dashboard')->with('error', 'Unauthorized access to proposal.');
        }

        $jenisStakeholder = $proposal->stakeholder->jenis_stakeholder->nama ?? '';
        $jenisStakeholderId = $proposal->stakeholder->jenis_stakeholder_id ?? null;
        $stakeholder = $proposal->stakeholder;

        // Map stakeholder fields according to Create.tsx
        $stakeholder_section = [];
        switch ((string)$jenisStakeholderId) {
            case '1': // DPR
                $stakeholder_section = [
                    'stakeholder' => $jenisStakeholder, // <-- add this line
                    'nama_pengusul' => $stakeholder->nama_pengusul ?? '',
                    'komisi' => $stakeholder->komisi ?? '',
                    'nama_partai' => $stakeholder->partai->nama ?? '',
                    'nama_narahubung' => $stakeholder->nama_narahubung ?? '',
                    'nomor_kontak_narahubung' => $stakeholder->nomor_kontak_narahubung ?? '',
                    'email' => $stakeholder->email_narahubung ?? '',
                ];
                break;
            case '2': // DPD
                $stakeholder_section = [
                    'stakeholder' => $jenisStakeholder,
                    'nama_wilayah' => $stakeholder->nama_wilayah ?? '',
                    'nama_pengusul' => $stakeholder->nama_pengusul ?? '',
                    'nama_partai' => $stakeholder->partai->nama ?? '',
                    'nama_narahubung' => $stakeholder->nama_narahubung ?? '',
                    'nomor_kontak_narahubung' => $stakeholder->nomor_kontak_narahubung ?? '',
                    'email' => $stakeholder->email_narahubung ?? '',
                ];
                break;
            case '3': // Kemenkeu
                $stakeholder_section = [
                    'stakeholder' => $jenisStakeholder,
                    'nama_pengusul_kemenkeu' => $stakeholder->nama_pengusul ?? '',
                    'nama_jabatan' => $stakeholder->jabatan ?? '',
                    'nama_narahubung' => $stakeholder->nama_narahubung ?? '',
                    'nomor_kontak_narahubung' => $stakeholder->nomor_kontak_narahubung ?? '',
                    'email' => $stakeholder->email_narahubung ?? '',
                ];
                break;
            case '4': // Lembaga Pemerintah
                $stakeholder_section = [
                    'stakeholder' => $jenisStakeholder,
                    'nama_lembaga' => $stakeholder->nama_lembaga ?? '',
                    'nama_pengusul' => $stakeholder->nama_pengusul ?? '',
                    'nama_narahubung' => $stakeholder->nama_narahubung ?? '',
                    'nomor_kontak_narahubung' => $stakeholder->nomor_kontak_narahubung ?? '',
                    'email' => $stakeholder->email_narahubung ?? '',
                ];
                break;
            case '5': // PEMDA
                $stakeholder_section = [
                    'stakeholder' => $jenisStakeholder,
                    'pemerintah_daerah' => $stakeholder->nama_pemda ?? '',
                    'nama_pengusul' => $stakeholder->nama_pengusul ?? '',
                    'jabatan' => $stakeholder->jabatan ?? '',
                    'nama_narahubung' => $stakeholder->nama_narahubung ?? '',
                    'nomor_kontak_narahubung' => $stakeholder->nomor_kontak_narahubung ?? '',
                    'email' => $stakeholder->email_narahubung ?? '',
                ];
                break;
            case '6': // Lembaga Pendidikan
                $stakeholder_section = [
                    'stakeholder' => $jenisStakeholder,
                    'nama_lembaga' => $stakeholder->nama_lembaga ?? '',
                    'nama_narahubung' => $stakeholder->nama_narahubung ?? '',
                    'nomor_kontak_narahubung' => $stakeholder->nomor_kontak_narahubung ?? '',
                    'email' => $stakeholder->email_narahubung ?? '',
                ];
                break;
            case '7': // NGO/Yayasan
                $stakeholder_section = [
                    'stakeholder' => $jenisStakeholder,
                    'nama_lembaga' => $stakeholder->nama_lembaga ?? '',
                    'nama_narahubung' => $stakeholder->nama_narahubung ?? '',
                    'nomor_kontak_narahubung' => $stakeholder->nomor_kontak_narahubung ?? '',
                    'email' => $stakeholder->email_narahubung ?? '',
                ];
                break;
            case '8': // Internal
                $stakeholder_section = [
                    'stakeholder' => $jenisStakeholder,
                    'nama_pengusul' => $stakeholder->nama_pengusul ?? '',
                    'jabatan' => $stakeholder->jabatan ?? '',
                    'nama_narahubung' => $stakeholder->nama_narahubung ?? '',
                    'nomor_kontak_narahubung' => $stakeholder->nomor_kontak_narahubung ?? '',
                    'email' => $stakeholder->email_narahubung ?? '',
                ];
                break;
            default: // Lainnya
                $stakeholder_section = [
                    'stakeholder' => $jenisStakeholder,
                    'nama_pengusul' => $stakeholder->nama_pengusul ?? '',
                    'nama_narahubung' => $stakeholder->nama_narahubung ?? '',
                    'nomor_kontak_narahubung' => $stakeholder->nomor_kontak_narahubung ?? '',
                    'email' => $stakeholder->email_narahubung ?? '',
                ];
                break;
        }

        // Add: Map Lembaga Penerima Bantuan section for frontend
        $lembagaPenerima = $proposal->lembagaPenerimaBantuan;
        $lembaga_penerima_section = [
            'nama_lembaga_penerima_bantuan' => $lembagaPenerima->nama ?? '',
            'nama_pengusul' => $lembagaPenerima->nama_pic ?? '',
            'email_lembaga_penyalur_bantuan' => $lembagaPenerima->email ?? '',
            'alamat' => $lembagaPenerima->alamat ?? '',
            'npwp_lembaga_penerima_bantuan' => $lembagaPenerima->npwp ?? '',
            'nib_lembaga_penerima_bantuan' => $lembagaPenerima->nib ?? '',
        ];

        // Add: jumlah_bantuan_diajukan for proposalData
        $jumlah_bantuan_diajukan = $proposal->jumlah_bantuan ?? '';

        $dokumenList = [];
        if ($proposal->dokument) {
            foreach (json_decode($proposal->dokument) as $doc) {
                $dokumenList[] = [
                    'name' => $doc,
                    'url' => Storage::url('tjsl/uploads/proposal/' . $doc)
                ];
            }
        }

        $render = [
            "id" => $proposal->id,
            "status" => $proposal->Status->status,
            "status_tandatangan" => $proposal->status_tandatangan?->status, // <-- added
            "stakeholder" => $jenisStakeholder,
            "stakeholder_section" => $stakeholder_section,
            "nomor_proposal" => $proposal->no_proposal,
            "tahun_proposal" => $proposal->tahun,
            "judul_proposal" => $proposal->judul,
            "tema_proposal" => $proposal->tema->tema ?? '',
            "deskripsi_proposal" => $proposal->deskripsi,
            "wilayah" => $proposal->Wilayah->nama ?? '',
            "jumlah_penerima_bantuan" => $proposal->jumlah_penerima_bantuan,
            "email_pic" => $proposal->users->email,
            "nama_pic_pt_smi" => $proposal->users->name,
            "dokument" => $dokumenList,
            // "dokument" => (empty($proposal->dokument)) ? "" : implode(";", json_decode($proposal->dokument)),
            "tanggal_proposal" => Carbon::parse($proposal->tanggal_proposal)->format('d-m-Y'),
            "users_pic_id" => $proposal->users_pic_id,
            "nama_lembaga_penerima_bantuan" => $proposal->lembagaPenerimaBantuan->nama ?? '',
            "email_lembaga_penerima_bantuan" => $proposal->lembagaPenerimaBantuan->email ?? '',
            "program_kegiatan" => $proposal->program_kegiatan ?? '',
            "lembaga_penerima_section" => $lembaga_penerima_section,
            "jumlah_bantuan_diajukan" => $this->formatRupiah($jumlah_bantuan_diajukan),
            "dokumen_penolakan" => 'Surat_Penolakan_' . ($proposal->lembagaPenerimaBantuan->nama ?? 'proposal') . '.pdf'
        ];

        return Inertia::render('TJSL/Proposal/DetailView', [
            'active'      => 'proposal',
            'proposal'    => $render,
        ]);
    }

    public function edit($id)
    {
        $settingsMaps = DB::table('settings_tjsl')->whereIn('name', ['google_maps_api_key', 'google_maps_api_id'])->get()->keyBy('name');
        $mapsKey = $settingsMaps->get('google_maps_api_key')->value ?? env('GOOGLE_MAPS_API_KEY', '');
        $mapsId = $settingsMaps->get('google_maps_api_id')->value ?? env('GOOGLE_MAPS_API_ID', '');

        $status = StatusTJSL::where('status', 'Aktif')->first();

        $proposal = ProposalModels::find($id);

        if (!$proposal) {
            return redirect()->route('tjsl.proposal.index')->with('error', 'Proposal not found.');
        }

        // Get Wilayah List
        $wilayah = Wilayah::get(['id as value', 'nama as label'])->toArray();

        // Get Tema List
        $tema = Tema::where('status_id', $status->id)->get(['id as value', 'tema as label'])->toArray();

        // Get List Stakholder
        $stakeholders = JenisStakeholder::where('status_id', $status->id)->get(['id as value', 'nama as label'])->toArray();

        // Get list lembaga penerima bantuan
        $lembagaPenerimaBantuan = LembagaPenerimaBantuan::get(['id as value', 'nama as label'])->toArray();

        if ($proposal->stakeholder) {
            if (!in_array($proposal->stakeholder->jenis_stakeholder_id, array_column($stakeholders, 'value'))) {
                array_unshift($partai, [
                    "value" => $proposal->stakeholder->jenis_stakeholder_id,
                    "label" => $proposal->stakeholder->jenis_stakeholder->nama ?? ''
                ]);
            }
        }

        if ($proposal->tema) {
            if (!in_array($proposal->tema->id, array_column($tema, 'value'))) {
                array_unshift($tema, [
                    "value" => $proposal->tema->id,
                    "label" => $proposal->tema->tema
                ]);
            }
        }

        // Prepare proposal data for frontend (reuse from detail)
        $jenisStakeholder = $proposal->stakeholder->jenis_stakeholder->nama ?? '';
        $jenisStakeholderId = $proposal->stakeholder->jenis_stakeholder_id ?? null;
        $stakeholder = $proposal->stakeholder;

        $stakeholder_section = [];
        switch ((string)$jenisStakeholderId) {
            case '1': // DPR
                $stakeholder_section = [
                    'stakeholder' => $jenisStakeholder, // <-- add this line
                    'stakeholder_id' => $stakeholder->id ?? null, // <-- add this line
                    'nama_pengusul' => $stakeholder->nama_pengusul ?? '',
                    'komisi' => $stakeholder->komisi ?? '',
                    'nama_partai' => $stakeholder->partai->nama ?? '',
                    'nama_narahubung' => $stakeholder->nama_narahubung ?? '',
                    'nomor_kontak_narahubung' => $stakeholder->nomor_kontak_narahubung ?? '',
                    'email' => $stakeholder->email_narahubung ?? '',
                ];
                break;
            case '2': // DPD
                $stakeholder_section = [
                    'stakeholder' => $jenisStakeholder,
                    'stakeholder_id' => $stakeholder->id ?? null,
                    'nama_wilayah' => $stakeholder->nama_wilayah ?? '',
                    'nama_pengusul' => $stakeholder->nama_pengusul ?? '',
                    'nama_partai' => $stakeholder->partai->nama ?? '',
                    'nama_narahubung' => $stakeholder->nama_narahubung ?? '',
                    'nomor_kontak_narahubung' => $stakeholder->nomor_kontak_narahubung ?? '',
                    'email' => $stakeholder->email_narahubung ?? '',
                ];
                break;
            case '3': // Kemenkeu
                $stakeholder_section = [
                    'stakeholder' => $jenisStakeholder,
                    'stakeholder_id' => $stakeholder->id ?? null,
                    'nama_pengusul' => $stakeholder->nama_pengusul ?? '',
                    'nama_jabatan' => $stakeholder->jabatan ?? '',
                    'nama_narahubung' => $stakeholder->nama_narahubung ?? '',
                    'nomor_kontak_narahubung' => $stakeholder->nomor_kontak_narahubung ?? '',
                    'email' => $stakeholder->email_narahubung ?? '',
                ];
                break;
            case '4': // Lembaga Pemerintah
                $stakeholder_section = [
                    'stakeholder' => $jenisStakeholder,
                    'stakeholder_id' => $stakeholder->id ?? null,
                    'nama_lembaga' => $stakeholder->nama_lembaga ?? '',
                    'nama_pengusul' => $stakeholder->nama_pengusul ?? '',
                    'nama_narahubung' => $stakeholder->nama_narahubung ?? '',
                    'nomor_kontak_narahubung' => $stakeholder->nomor_kontak_narahubung ?? '',
                    'email' => $stakeholder->email_narahubung ?? '',
                ];
                break;
            case '5': // PEMDA
                $stakeholder_section = [
                    'stakeholder' => $jenisStakeholder,
                    'stakeholder_id' => $stakeholder->id ?? null,
                    'pemerintah_daerah' => $stakeholder->nama_pemda ?? '',
                    'nama_pengusul' => $stakeholder->nama_pengusul ?? '',
                    'jabatan' => $stakeholder->jabatan ?? '',
                    'nama_narahubung' => $stakeholder->nama_narahubung ?? '',
                    'nomor_kontak_narahubung' => $stakeholder->nomor_kontak_narahubung ?? '',
                    'email' => $stakeholder->email_narahubung ?? '',
                ];
                break;
            case '6': // Lembaga Pendidikan
                $stakeholder_section = [
                    'stakeholder' => $jenisStakeholder,
                    'stakeholder_id' => $stakeholder->id ?? null,
                    'nama_lembaga' => $stakeholder->nama_lembaga ?? '',
                    'nama_narahubung' => $stakeholder->nama_narahubung ?? '',
                    'nomor_kontak_narahubung' => $stakeholder->nomor_kontak_narahubung ?? '',
                    'email' => $stakeholder->email_narahubung ?? '',
                ];
                break;
            case '7': // NGO/Yayasan
                $stakeholder_section = [
                    'stakeholder' => $jenisStakeholder,
                    'stakeholder_id' => $stakeholder->id ?? null,
                    'nama_lembaga' => $stakeholder->nama_lembaga ?? '',
                    'nama_narahubung' => $stakeholder->nama_narahubung ?? '',
                    'nomor_kontak_narahubung' => $stakeholder->nomor_kontak_narahubung ?? '',
                    'email' => $stakeholder->email_narahubung ?? '',
                ];
                break;
            case '8': // Internal
                $stakeholder_section = [
                    'stakeholder' => $jenisStakeholder,
                    'stakeholder_id' => $stakeholder->id ?? null,
                    'nama_pengusul' => $stakeholder->nama_pengusul ?? '',
                    'jabatan' => $stakeholder->jabatan ?? '',
                    'nama_narahubung' => $stakeholder->nama_narahubung ?? '',
                    'nomor_kontak_narahubung' => $stakeholder->nomor_kontak_narahubung ?? '',
                    'email' => $stakeholder->email_narahubung ?? '',
                ];
                break;
            default: // Lainnya
                $stakeholder_section = [
                    'stakeholder' => $jenisStakeholder,
                    'stakeholder_id' => $stakeholder->id ?? null,
                    'nama_pengusul' => $stakeholder->nama_pengusul ?? '',
                    'nama_narahubung' => $stakeholder->nama_narahubung ?? '',
                    'nomor_kontak_narahubung' => $stakeholder->nomor_kontak_narahubung ?? '',
                    'email' => $stakeholder->email_narahubung ?? '',
                ];
                break;
        }

        $lembagaPenerima = $proposal->lembagaPenerimaBantuan;
        $lembaga_penerima_section = [
            'lembaga_penerima_bantuan_id' => $lembagaPenerima->id ?? '',
            'nama_lembaga_penerima_bantuan' => $lembagaPenerima->nama ?? '',
            'nama_pengusul' => $lembagaPenerima->nama_pic ?? '',
            'email_lembaga_penerima_bantuan' => $lembagaPenerima->email ?? '',
            'alamat' => $lembagaPenerima->alamat ?? '',
            'npwp_lembaga_penerima_bantuan' => $lembagaPenerima->npwp ?? '',
            'nib_lembaga_penerima_bantuan' => $lembagaPenerima->nib ?? '',
        ];

        $jumlah_bantuan_diajukan = $proposal->jumlah_bantuan ?? '';

        if (!empty($proposal->maps) && count($proposal->maps) > 0) {
            $maps = [
                "lat" => $proposal->maps[0]->latitude,
                "lng" => $proposal->maps[0]->longitude,
            ];
        }

        $render = [
            "id" => $proposal->id,
            "status" => $proposal->Status->status,
            "status_tandatangan" => $proposal->status_tandatangan?->status, // <-- added
            "stakeholder" => $jenisStakeholder,
            "stakeholder_section" => $stakeholder_section,
            "nomor_proposal" => $proposal->no_proposal,
            "tahun_proposal" => $proposal->tahun,
            "judul_proposal" => $proposal->judul,
            "tema_proposal" => $proposal->tema->tema ?? '',
            "deskripsi_proposal" => $proposal->deskripsi,
            "wilayah" => $proposal->Wilayah->nama ?? '',
            "jumlah_penerima_bantuan" => $proposal->jumlah_penerima_bantuan,
            "email_pic" => $proposal->users->email,
            "nama_pic_pt_smi" => $proposal->users->name,
            "dokument" => (empty($proposal->dokument)) ? "" : implode(";", json_decode($proposal->dokument)),
            "tanggal_proposal" => Carbon::parse($proposal->tanggal_proposal)->format('Y-m-d'),
            "users_pic_id" => $proposal->users_pic_id,
            "lembaga_penerima_bantuan_id" => $proposal->lembaga_penerima_bantuan_id,
            "nama_lembaga_penerima_bantuan" => $proposal->lembagaPenerimaBantuan->nama ?? '',
            "email_lembaga_penerima_bantuan" => $proposal->lembagaPenerimaBantuan->email ?? '',
            "program_kegiatan" => $proposal->program_kegiatan ?? '',
            "lembaga_penerima_section" => $lembaga_penerima_section,
            "jumlah_bantuan_diajukan" => $this->formatRupiah($jumlah_bantuan_diajukan),
            "dokumen_penolakan" => 'Surat_Penolakan_' . ($proposal->lembagaPenerimaBantuan->nama ?? 'proposal') . '.pdf',
            "maps" => $maps ?? [],
            "file_surat_pernyataan" => $proposal->file_surat_pernyataan,
            "file_pks" => $proposal->file_pks,
        ];

        return Inertia::render('TJSL/Proposal/Edit', [
            'active' => 'proposal',
            'proposal' => $render,
            'wilayah' => $wilayah,
            'tema' => $tema,
            'curentYear' => date('Y'),
            'uniqueCode' => $proposal->no_proposal,
            'stakeholders' => $stakeholders,
            'lembagaPenerimaBantuan' => $lembagaPenerimaBantuan,
            'mapsKey' => $mapsKey,
            'mapsId' => $mapsId,
        ]);
    }

    public function create()
    {
        $settingsMaps = DB::table('settings_tjsl')->whereIn('name', ['google_maps_api_key', 'google_maps_api_id'])->get()->keyBy('name');
        $mapsKey = $settingsMaps->get('google_maps_api_key')->value ?? env('GOOGLE_MAPS_API_KEY', '');
        $mapsId = $settingsMaps->get('google_maps_api_id')->value ?? env('GOOGLE_MAPS_API_ID', '');

        $status = StatusTJSL::where('status', 'Aktif')->first();

        // Get Wilayah List
        $wilayah = Wilayah::get(['id as value', 'nama as label'])->toArray();

        // Get Tema List
        $tema = Tema::where('status_id', $status->id)->get(['id as value', 'tema as label'])->toArray();

        // Get List Stakholder
        $stakeholders = JenisStakeholder::where('status_id', $status->id)->get(['id as value', 'nama as label'])->toArray();

        $uniqueCode = $this->generateProposalCode();

        // Get list lembaga penerima bantuan
        $lembagaPenerimaBantuan = LembagaPenerimaBantuan::get(['id as value', 'nama as label'])->toArray();

        return Inertia::render('TJSL/Proposal/Create', [
            'active' => 'proposal',
            'wilayah' => $wilayah,
            'tema' => $tema,
            'curentYear' => date('Y'),
            'uniqueCode' => $uniqueCode,
            'stakeholders' => $stakeholders,
            'lembagaPenerimaBantuan' => $lembagaPenerimaBantuan,
            'mapsKey' => $mapsKey,
            'mapsId' => $mapsId,
        ]);
    }

    public function store(Request $request)
    {
        $forms      = $request->input('form');
        $fileData   = $request->file('form');
        $status     = $request->input('status');
        $fileNames  = [];
        $fileSP     = null;
        $filePKS    = null;
        $latestProposal = $this->generateProposalCode();
        $maps       = $forms['maps'];

        if (empty($forms) && empty($fileData)) return;

        // Handle file uploads
        if (!empty($fileData)) {
            if (isset($fileData["dokumen_proposal"])) {
                foreach ($fileData["dokumen_proposal"] as $value) {
                    $newName = fileUploadNameUnix($value->getClientOriginalName());
                    $fileNames[] = $newName;
                    $value->storeAs('tjsl/uploads/proposal', $newName, 'public');
                }
            }
            if (isset($fileData["file_surat_pernyataan"])) {
                $fileSP = fileUploadNameUnix($fileData["file_surat_pernyataan"]->getClientOriginalName());
                $fileData["file_surat_pernyataan"]->storeAs('tjsl/uploads/proposal', $fileSP, 'public');
            }
            if (isset($fileData["file_pks"])) {
                $filePKS = fileUploadNameUnix($fileData["file_pks"]->getClientOriginalName());
                $fileData["file_pks"]->storeAs('tjsl/uploads/proposal', $filePKS, 'public');
            }
        }

        // Status Information
        $statusString = StatusTJSL::find($status);
        $usersPic = checkUserFromMaxFlow($forms['email_pic_pt_smi'] ?? null);

        // Stakeholder handling (if needed, create or use existing)
        $stakeholderId = null;
        if (!empty($forms['stakeholder_id'])) {
            $stakeholderId = $forms['stakeholder_id'];
        } else {
            // Optionally create stakeholder if needed, or leave null
            $stakeholderId = null;
        }

        // Lembaga penerima bantuan id
        $lembagaPenerimaBantuanId = null;
        if (!empty($forms['lembaga_penerima_bantuan_id'])) {
            $lembagaPenerimaBantuanId = $forms['lembaga_penerima_bantuan_id'];
        } elseif (!empty($forms['lembaga_penerima_bantuan'][0]['value'])) {
            $lembagaPenerimaBantuanId = $forms['lembaga_penerima_bantuan'][0]['value'];
        }
        $wilayahMaps = null;
        if ($maps['lat'] && $maps['lng']) {
            $wilayahMaps = Wilayah::select('id')->where('nama', 'like', '%' . $maps['wilayah'] . '%')->first();
        }

        // Prepare Proposal data
        $propDatas = [
            "lembaga_penerima_bantuan_id" => (int)$lembagaPenerimaBantuanId,
            "no_proposal"                 => $latestProposal,
            "tahun"                       => $forms['tahun'],
            "status_proposal_id"          => (int)$status,
            "status_tanda_tangan_id"      => 0,
            "judul"                       => $forms['judul_proposal'],
            "tanggal_proposal"            => $forms['tanggal_proposal'],
            "deskripsi"                   => $forms['deskripsi'],
            "wilayah_id"                  => $wilayahMaps ? $wilayahMaps->id : null,
            "users_pic_id"                => $usersPic ? $usersPic->id : null,
            "stakeholder_id"              => (int)$stakeholderId,
            "dokument"                    => json_encode($fileNames),
            "file_surat_pernyataan"       => $fileSP,
            "file_pks"                    => $filePKS,
            "jumlah_bantuan"              => $this->parseToDecimal($forms['jumlah_bantuan_yang_diajukan']),
            "jumlah_penerima_bantuan"     => $forms['jumlah_penerima_bantuan'],
            "program_kegiatan"            => $forms['program_kegiatan'],
            "created_by"                  => auth()->user()->id,
            "updated_by"                  => auth()->user()->id,
            "created_at"                  => now(),
            "updated_at"                  => now(),
            "tema_id"                     => (int)$forms['tema_proposal'] ?? null,
        ];

        DB::beginTransaction();

        try {
            // Insert Proposal
            $proposal = ProposalModels::create($propDatas);

            // Save approval log
            $proposal->approvals()->create([
                'request_users_tjsl_id' => Auth::user()->id,
                'request_status_tjsl_id' => $status,
                'created_by' => Auth::user()->id,
                'created_at' => now(),
            ]);

            if ($maps['lat'] && $maps['lng']) {
                $proposal->maps()->create([
                    'latitude' => $maps['lat'],
                    'longitude' => $maps['lng'],
                    'wilayah_id' => $wilayahMaps ? $wilayahMaps->id : null,
                    'provinsi' => $maps['provinsi'] ?? '',
                    'kota_kabupaten' => $maps['kabupaten'] ?? '',
                    'created_by' => Auth::user()->id,
                    'updated_by' => Auth::user()->id,
                    'created_at' => now(),
                ]);
            }

            // Save Log
            $this->saveLog('proposal_tjsl', $proposal->id, "create new record status : " . ($statusString->status ?? ''), Auth::user()->id);

            DB::commit();

            // send notifications (system + email) after successful commit
            try {
                $newProposalService = new NewProposalNotification();

                // determine recipients based on PIC and status
                $recipientsRole = getRoleIdsByPermissionKey('tjsl-proposal-approve');

                if (!empty($recipientsRole) && $status == 3) {

                    $message = 'Proposal ' . ($proposal->no_proposal ?? '') . ' telah dibuat oleh ' . (Auth::user()->name ?? '') . ". <a style='color: #007bff;' href='" . route('tjsl.proposal.detail.view', $proposal->id) . "'>Lihat Detail</a>";

                    // system notification (ReminderTJSl)
                    $newProposalService->sendSystemNotification($proposal, $recipientsRole, [], $message);
                }

                // send email to PIC (service already handles missing email)
                $newProposalService->sendNewProposalEmail($proposal);
            } catch (\Exception $ex) {
                // Custom error log file creation
                $logDir = storage_path('logs/proposal/notification');
                if (!is_dir($logDir)) {
                    mkdir($logDir, 0777, true);
                }
                $logFile = $logDir . '/' . date('Ymd') . '-error.log';
                file_put_contents(
                    $logFile,
                    '[' . date('Y-m-d H:i:s') . '] ' . $ex->getMessage() . PHP_EOL,
                    FILE_APPEND
                );
            }

            return redirect()->route("tjsl.proposal.index")->with('success', 'Data saved successfully!!');
        } catch (\Exception $e) {
            DB::rollback();
            Log::error('Error create Proposal: ' . $e->getMessage());
            return redirect()->route("tjsl.proposal.index")->with('error', 'Something went wrong!');
        }
    }

    public function update(Request $request)
    {
        $forms      = $request->input('form');
        $id         = $request->input('id');
        $fileData   = $request->file('form');
        $status     = $request->input('status');
        $fileNames  = [];
        $fileSP     = null;
        $filePKS    = null;
        $maps       = $forms['maps'];

        if (empty($forms) || empty($id)) return;

        $proposal = ProposalModels::find($id);

        if (!$proposal) {
            return redirect()->route('tjsl.proposal.index')->with('error', 'Proposal not found!');
        }

        // Handle file uploads if any
        if (!empty($fileData)) {
            if (isset($fileData["dokumen_proposal"])) {
                foreach ($fileData["dokumen_proposal"] as $value) {
                    $newName = fileUploadNameUnix($value->getClientOriginalName());
                    $fileNames[] = $newName;
                    $value->storeAs('tjsl/uploads/proposal', $newName, 'public');
                }
            } else {
                $fileNames = json_decode($proposal->dokument);
            }

            if (isset($fileData["file_surat_pernyataan"])) {
                $fileSP = fileUploadNameUnix($fileData["file_surat_pernyataan"]->getClientOriginalName());
                $fileData["file_surat_pernyataan"]->storeAs('tjsl/uploads/proposal', $fileSP, 'public');
            } else {
                $fileSP = $proposal->file_surat_pernyataan;
            }

            if (isset($fileData["file_pks"])) {
                $filePKS = fileUploadNameUnix($fileData["file_pks"]->getClientOriginalName());
                $fileData["file_pks"]->storeAs('tjsl/uploads/proposal', $filePKS, 'public');
            } else {
                $filePKS = $proposal->file_pks;
            }
        } else {
            $fileNames = json_decode($proposal->dokument);
            $fileSP = $proposal->file_surat_pernyataan;
            $filePKS = $proposal->file_pks;
        }

        // Status Information
        $statusString = StatusTJSL::find($status);
        $usersPic = checkUserFromMaxFlow($forms['email_pic_pt_smi'] ?? null);

        // Stakeholder handling (use existing)
        $stakeholderId = !empty($forms['stakeholder_id']) ? $forms['stakeholder_id'] : null;

        // Lembaga penerima bantuan id
        $lembagaPenerimaBantuanId = null;
        if (!empty($forms['lembaga_penerima_bantuan_id'])) {
            $lembagaPenerimaBantuanId = $forms['lembaga_penerima_bantuan_id'];
        } elseif (!empty($forms['lembaga_penerima_bantuan'][0]['value'])) {
            $lembagaPenerimaBantuanId = $forms['lembaga_penerima_bantuan'][0]['value'];
        }

        $wilayahMaps = Wilayah::select('id')->where('nama', 'like', '%' . $maps['wilayah'] . '%')->first();

        // Prepare Proposal data
        $propDatas = [
            "lembaga_penerima_bantuan_id" => (int)$lembagaPenerimaBantuanId,
            "tahun"                       => $forms['tahun'],
            "status_proposal_id"          => (int)$status,
            "judul"                       => $forms['judul_proposal'],
            "tanggal_proposal"            => $forms['tanggal_proposal'],
            "deskripsi"                   => $forms['deskripsi'],
            "wilayah_id"                  => $wilayahMaps ? $wilayahMaps->id : null,
            "users_pic_id"                => $usersPic ? $usersPic->id : null,
            "stakeholder_id"              => (int)$stakeholderId,
            "dokument"                    => json_encode($fileNames),
            "file_surat_pernyataan"       => $fileSP,
            "file_pks"                    => $filePKS,
            "jumlah_bantuan"              => $this->parseToDecimal($forms['jumlah_bantuan_yang_diajukan']),
            "jumlah_penerima_bantuan"     => $forms['jumlah_penerima_bantuan'],
            "program_kegiatan"            => $forms['program_kegiatan'],
            "updated_by"                  => auth()->user()->id,
            "updated_at"                  => now(),
            "tema_id"                     => (int)$forms['tema_proposal'] ?? null,
        ];

        DB::beginTransaction();

        try {
            $proposal->update($propDatas);

            // Save approval log
            $proposal->approvals()->update([
                'request_users_tjsl_id' => Auth::user()->id,
                'request_status_tjsl_id' => $status,
                'created_by' => Auth::user()->id,
                'created_at' => now(),
            ]);

            if (!empty($proposal->maps) && count($proposal->maps) == 0) {
                $proposal->maps()->create([
                    'latitude' => $maps['lat'],
                    'longitude' => $maps['lng'],
                    'wilayah_id' => $wilayahMaps ? $wilayahMaps->id : null,
                    'provinsi' => $maps['provinsi'] ?? '',
                    'kota_kabupaten' => $maps['kabupaten'] ?? '',
                    'created_by' => Auth::user()->id,
                    'updated_by' => Auth::user()->id,
                    'created_at' => now(),
                ]);
            } else {
                // Update existing map
                $mapRecord = $proposal->maps()->first();
                if ($mapRecord) {
                    $wilayahMaps = Wilayah::select('id')->where('nama', 'like', '%' . $maps['wilayah'] . '%')->first();

                    $mapRecord->update([
                        'latitude' => $maps['lat'],
                        'longitude' => $maps['lng'],
                        'wilayah_id' => $wilayahMaps ? $wilayahMaps->id : null,
                        'provinsi' => $maps['provinsi'] ?? '',
                        'kota_kabupaten' => $maps['kabupaten'] ?? '',
                        'updated_by' => Auth::user()->id,
                    ]);
                }
            }

            // Save Log
            $this->saveLog('proposal_tjsl', $proposal->id, "update record status : " . ($statusString->status ?? ''), Auth::user()->id);

            DB::commit();
            return redirect()->route("tjsl.proposal.index")->with('success', 'Data updated successfully!');
        } catch (\Exception $e) {
            DB::rollback();
            Log::error('Error update Proposal: ' . $e->getMessage());
            return redirect()->route("tjsl.proposal.index")->with('error', 'Something went wrong!');
        }
    }

    public function delete($id)
    {
        $proposal = ProposalModels::find($id);

        if (!$proposal) return;

        DB::beginTransaction();
        try {

            // Delete Proposal
            $proposal->delete();

            // Delete approval tjsl
            $proposal->approvals()->delete();

            // Delete log
            $this->deleteLog('proposal_tjsl', $id);

            DB::commit();

            return true;
        } catch (\Exception $e) {
            DB::rollback();
            Log::error('Error deleting proposal: ' . $e->getMessage());
            return false;
        }
    }

    public function changeStatusProposal($id, $status, Request $request)
    {
        $id = $id;
        $status = $status;

        if (empty($id) || empty($status)) return;

        $extraReason = $request->input('extraReason');
        $status_proposal = $request->input('status_proposal');
        $nomor_penolakan = $request->input('nomorPenolakan');
        $keterangan_penolakan = $request->input('keterangan_penolakan');

        DB::beginTransaction();

        try {
            // Update the proposal status
            $proposal = ProposalModels::find($id);

            if (!$proposal) return;

            $proposal->status_proposal_id = $status_proposal;
            $recipients = $proposal->created_by ? [$proposal->created_by] : [];

            if ($status_proposal == 6) :
                $proposal->nomor_penolakan = $nomor_penolakan; // Save the nomor penolakan
                $proposal->keterangan_penolakan = $keterangan_penolakan; // Save the reason for rejection
                $proposal->status_tanda_tangan_id = 0; // Save the status tanda tangan
            endif;

            // Save approval log
            $proposal->approvals()->update([
                'approval_users_tjsl_id' => Auth::user()->id,
                'approval_status_tjsl_id' => $status_proposal,
                'approval_date' => now(),
                'notes' => $extraReason,
                'updated_by' => Auth::user()->id,
                'updated_at' => now(),
            ]);

            // Save the proposal
            $proposal->save();

            // Update lembaga penerima bantuan if needed
            $lembagaPenerima = LembagaPenerimaBantuan::find($proposal->lembaga_penerima_bantuan_id);

            if ($lembagaPenerima) :
                if ($status_proposal != 18) {
                    $lembagaPenerima->status_id = 4; // 4 is the status for "selesai" check status_tjsl table
                }
                $lembagaPenerima->kriteria_id = $status;
                $lembagaPenerima->alasan_penolakan = $extraReason; // Save the reason for rejection
                $lembagaPenerima->updated_by = Auth::user()->id;
                $lembagaPenerima->updated_at = now();
                $lembagaPenerima->save();
            endif;

            // Save Log (include alasan/extraReason if needed)
            if ($status_proposal == 5) {
                $logMsg = "change status proposal to Disetujui";
                // Send approval email via service
                (new ProposalApprovalNotificationService())->sendApprovalEmail($proposal, Auth::user());

                // Prepare recipients (emails) and send a system notification
                $message = 'Proposal ' . ($proposal->no_proposal ?? '') . ' telah <b style="color: green;">Disetujui</b> oleh ' . Auth::user()->name . ". <a style='color: #007bff;' href='" . route('tjsl.proposal.detail', $proposal->id) . "'>Lihat Detail</a>";
                (new ProposalApprovalNotificationService())->sendSystemNotification($proposal, $recipients, $message);
            }

            if ($status_proposal == 6) {
                $logMsg = "change status proposal to Ditolak";

                $reasonText = !empty($extraReason) ? ' Alasan: ' . $extraReason : '';
                $message = 'Proposal ' . ($proposal->no_proposal ?? '') . ' telah <b style="color: red;">Ditolak</b> oleh ' . Auth::user()->name . " Alasan : " . $reasonText . ". <a style='color: #007bff;' href='" . route('tjsl.proposal.detail', $proposal->id) . "'>Lihat Detail</a>";
                (new ProposalApprovalNotificationService())->sendSystemNotification($proposal, $recipients, $message);

                $kadiv = getRoleIdsByPermissionKey('tjsl-proposal-signature');
                (new ProposalApprovalNotificationService())->sendSystemNotification($proposal, $kadiv, $message);
            }

            if ($status_proposal == 18) {
                $logMsg = "change status proposal to Revisi";

                $reasonText = !empty($extraReason) ? ' Alasan: ' . $extraReason : '';
                $message = 'Proposal ' . ($proposal->no_proposal ?? '') . ' perlu <b style="color: orange;">Direvisi</b>. ' . $reasonText . ". <a style='color: #007bff;' href='" . route('tjsl.proposal.detail', $proposal->id) . "'>Lihat Detail</a>";
                (new ProposalApprovalNotificationService())->sendSystemNotification($proposal, $recipients, $message);
            }

            $this->saveLog('proposal_tjsl', $id, $logMsg, Auth::user()->id);

            DB::commit();
            return response()->json(["status" => "Data updated successfully!"]);
        } catch (\Exception $e) {
            DB::rollback();
            Log::error('Error changing proposal status: ' . $e->getMessage());
            return response()->json(["status" => "Something went wrong!"], 500);
        }
    }

    public function getHistoryLogs($id)
    {
        $query = LogHistoryTjsl::select('history_changes_log_tjsl.id', 'users.name as name', 'history_changes_log_tjsl.created_at', 'history_changes_log_tjsl.actions', 'history_changes_log_tjsl.modules')
            ->leftJoin('users', 'users.id', '=', 'history_changes_log_tjsl.created_by')
            ->where('ids_primary_module', $id)
            ->where('modules', 'proposal_tjsl')
            ->orderBy('history_changes_log_tjsl.created_at', 'DESC')
            ->get();

        return [
            'data' => $query
        ];
    }

    public function download($id)
    {
        // Find data
        $search = ProposalModels::find($id);
        $curUser = Auth::user();
        $fileNotExist = [];

        if (empty($search)) return redirect()->route("tjsl.proposal.index")->with('error', 'Data not found!');

        // Check if file exist
        $files = json_decode($search->dokument);

        if (empty($files)) return redirect()->route("tjsl.proposal.index")->with('error', 'No file can be downloaded!');
        // dd($files);
        foreach ($files as $key => $file) :

            // Check if exist files
            $fullPath = public_path('storage/tjsl/uploads/proposal/' . $file);

            if (!File::exists($fullPath)) :
                $fileNotExist[] = $file;
            endif;

        endforeach;

        if (count($fileNotExist) === count($files)) return redirect()->route("tjsl.proposal.index")->with('error', 'No file can be downloaded!');

        // Create a new zip file
        $zip = new ZipArchive();
        $zipFileName = 'proposal_' . $search->nama_file_assessment . '.zip';
        $zipFilePath = storage_path('app/public/' . $zipFileName);

        if ($zip->open($zipFilePath, ZipArchive::CREATE) !== TRUE) {
            return redirect()->route("tjsl.proposal.index")->with('error', 'Failed to create zip file!');
        }

        // Add files to the zip archive
        foreach ($files as $file) {
            // Get the full path to the file in public/storage/uploads
            $fullPath = public_path('storage/tjsl/uploads/proposal/' . $file);

            // Add file to the zip with its base name (without the full path)
            $zip->addFile($fullPath, basename($fullPath));
        }

        // Close the zip file
        $zip->close();

        $saveLog = $this->saveLog('proposal_tjsl', $id, "download dokumen proposal", $curUser->id);

        // Create logs
        $this->auditCustomLog(ProposalModels::class, "Download", $id);

        // Return the zip file as a download response
        return response()->download($zipFilePath)->deleteFileAfterSend(true);
    }

    public function takeover($id)
    {
        $proposal = ProposalModels::find($id);

        if (!$proposal) return;

        DB::beginTransaction();
        try {
            $oldPic = $proposal->users; // Get the old PIC
            // Update the proposal with the new user ID
            $proposal->users_pic_id = Auth::user()->id;
            $proposal->save();

            $newPic = Auth::user();
            $sendNotification = new NotificationService();

            // send notificationFrom
            $sendNotification->sendPicChangedNotification(
                $oldPic->email,
                $proposal->no_proposal,
                $proposal->lembagaPenerimaBantuan?->nama,
                $proposal->stakeholder?->jenis_stakeholder?->nama,
                $oldPic->name,
                $newPic->name,
                $oldPic->name,
                "Proposal"
            );

            // send notificationTo
            $sendNotification->sendPicChangedNotification(
                $newPic->email,
                $proposal->no_proposal,
                $proposal->lembagaPenerimaBantuan?->nama,
                $proposal->stakeholder?->jenis_stakeholder?->nama,
                $oldPic->name,
                $newPic->name,
                $newPic->name,
                "Proposal"
            );

            // Save Log
            $saveLog = $this->saveLog('proposal_tjsl', $id, "takeover proposal", Auth::user()->id);

            DB::commit();
            return true;
        } catch (\Exception $e) {
            DB::rollback();
            Log::error('Error taking over proposal: ' . $e->getMessage());
            return false;
        }
    }

    public function getStakeHolderList(Request $request)
    {
        $jenis = $request->input('sectionMap');

        if (empty($jenis)) {
            return response()->json([]);
        }

        // Map jenis to column
        $columnMap = [
            1 => 'nama_pengusul',
            2 => 'nama_pengusul',
            3 => 'nama_pengusul',
            4 => 'nama_lembaga',
            5 => 'nama_pemda',
            6 => 'nama_lembaga',
            7 => 'nama_lembaga',
            8 => 'nama_pengusul',
            9 => 'nama_pengusul',
        ];

        $results = [];

        if (isset($columnMap[$jenis])) {
            $column = $columnMap[$jenis];
        } else {
            $column = 'nama_pengusul';
        }

        // Example: fetch from Stakeholder table, adjust as needed
        $results = Stakeholder::select(['id', "$column as value"])
            ->whereNotNull($column)
            ->where('jenis_stakeholder_id', $jenis)
            ->get()
            ->map(function ($item) {
                return [
                    'id' => $item->id,
                    'value' => $item->value,
                ];
            })
            ->toArray();

        return response()->json($results);
    }

    public function stakeholderDetail($id)
    {
        $stakeholder = Stakeholder::find($id);

        if (!$stakeholder) {
            return response()->json(['error' => 'Stakeholder not found'], 404);
        }


        return response()->json([
            'nama_partai' => $stakeholder->partai ? $stakeholder->partai->nama : null,
            'komisi' => $stakeholder->komisi,
            'nama_narahubung' => $stakeholder->nama_narahubung,
            'nomor_kontak_narahubung' => $stakeholder->nomor_kontak_narahubung,
            'email_narahubung' => $stakeholder->email_narahubung,
            'nama_wilayah' => $stakeholder->nama_wilayah,
            'jabatan' => $stakeholder->jabatan,
            'nama_lembaga' => $stakeholder->nama_lembaga,
            'nama_pengusul' => $stakeholder->nama_pengusul,
            'nama_pemda' => $stakeholder->nama_pemda,
        ]);
    }

    public function getMaxFlowUser(Request $request)
    {
        $q = $request->query('q');

        // Check local User first
        $user = User::where('email', $q)->first();

        if ($user) {
            return [
                'name' => $user->name ?? '',
                'email' => $user->email ?? '',
            ];
        }

        // Fallback to MaxFlowUser if not found in User
        $findUser = MaxFlowUser::where('Email', $q)->first();

        if (empty($findUser)) return;

        return [
            'name' => $findUser->Employee_Name ?? '',
            'email' => $findUser->Email ?? '',
        ];
    }

    public function getLembagaPenerimaDetail($id)
    {
        $lembaga = LembagaPenerimaBantuan::find($id);

        if (!$lembaga) {
            return response()->json(['error' => 'Not found'], 404);
        }

        return response()->json([
            'id' => $lembaga->id,
            'nama_pic' => $lembaga->nama_pic,
            'email' => $lembaga->email,
            'alamat' => $lembaga->alamat,
            'npwp' => $lembaga->npwp,
            'nib' => $lembaga->nib,
        ]);
    }

    public function downloadSuratPenolakan($id)
    {
        $proposal = ProposalModels::with(['lembagaPenerimaBantuan', 'stakeholder', 'users'])->find($id);

        if (!$proposal) {
            return redirect()->route('tjsl.proposal.index')->with('error', 'Proposal not found.');
        }

        // Render the HTML view
        $html = view('tjsl.proposal.surat_penolakan', [
            'proposal' => $proposal,
        ])->render();

        // Generate PDF from HTML
        $pdf = Pdf::loadHTML($html);

        $filename = 'Surat_Penolakan_' . ($proposal->lembagaPenerimaBantuan->nama ?? 'proposal') . '.pdf';

        // Return PDF as download
        return $pdf->download($filename);
    }

    public function changeFinancialPic(Request $request, $id)
    {
        $request->validate([
            'financial_pic_id' => 'required|exists:users,id',
        ]);

        $proposal = ProposalModels::findOrFail($id);
        $proposal->financial_pic_id = $request->input('financial_pic_id');
        $proposal->save();

        // Log the change
        $financialPic = User::find($proposal->financial_pic_id);
        $this->saveLog('proposal_tjsl', $proposal->id, "assigned financial PIC to : " . ($financialPic->name ?? '-'), Auth::user()->id);

        return response()->json([
            'success' => true,
            'message' => 'Financial PIC assigned successfully.'
        ]);
    }
}
