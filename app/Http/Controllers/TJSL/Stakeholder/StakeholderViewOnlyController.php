<?php

namespace App\Http\Controllers\TJSL\Stakeholder;

use App\Domain\TJSL\LogHistory\Models\LogHistoryTjsl;
use App\Domain\TJSL\LogHistory\Traits\LogHistoryTjslTraits;
use App\Domain\TJSL\MasterData\Models\JenisStakeholder;
use App\Domain\TJSL\MasterData\Models\PartaiTJSL;
use App\Domain\TJSL\MasterData\Models\Proposal;
use App\Domain\TJSL\MasterData\Models\Stakeholder;
use App\Domain\TJSL\MasterData\Models\StatusTJSL;
use App\Domain\TJSL\MasterData\Models\LembagaPenerimaBantuan;
use App\Domain\TJSL\MasterData\Models\AssessmentTJSL;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;

class StakeholderViewOnlyController extends Controller
{
    use LogHistoryTjslTraits;

    public function index()
    {
        return Inertia::render("TJSL/StakeholderViewOnly/Index", [
            'active' => 'stakeholder',
        ]);
    }

    public function indexView()
    {
        return Inertia::render("TJSL/StakeholderViewOnly/Index", [
            'active' => 'stakeholder',
        ]);
    }

    public function create()
    {
        $status = StatusTJSL::where('status', 'Aktif')->first();
        // Get List of Stakeholder Types
        $jenisStakeholder = JenisStakeholder::query(['id', 'nama'])
            ->orderBy('id')
            ->where('status_id', $status->id) // Only active jenis_stakeholder
            ->get()->toArray();

        // Get Partai List
        $partai = PartaiTJSL::query(['id', 'nama'])
            ->orderBy('id')
            ->where('status_id', $status->id) // Only active partai
            ->get()->toArray();

        return Inertia::render('TJSL/Stakeholder/Create', [
            'active' => 'stakeholder',
            'jenisStakeholder' => $jenisStakeholder,
            'partai' => $partai,
        ]);
    }

    public function detail($id)
    {
        $stakeholder = Stakeholder::query()
            ->select([
                'stakeholder_tjsl.id',
                'stakeholder_tjsl.jenis_stakeholder_id',
                'stakeholder_tjsl.partai_id',
                'stakeholder_tjsl.komisi',
                'stakeholder_tjsl.nama_narahubung',
                'stakeholder_tjsl.nomor_kontak_narahubung',
                'stakeholder_tjsl.email_narahubung',
                'stakeholder_tjsl.nama_wilayah',
                'stakeholder_tjsl.jabatan',
                'stakeholder_tjsl.nama_lembaga',
                'stakeholder_tjsl.nama_pengusul',
                'stakeholder_tjsl.nama_pemda',
                'jenis_stakeholder_tjsl.nama as jenis_stakeholder',
            ])
            ->leftJoin('jenis_stakeholder_tjsl', 'jenis_stakeholder_tjsl.id', '=', 'stakeholder_tjsl.jenis_stakeholder_id')
            ->where('stakeholder_tjsl.id', $id)
            ->first();

        // Map for frontend VerticalTable
        $fieldsMap = [
            1 => [ // DPR
                ['label' => 'Nama Stakeholder', 'key' => 'jenis_stakeholder'],
                ['label' => 'Nama Pengusul', 'key' => 'nama_pengusul'],
                ['label' => 'Komisi', 'key' => 'komisi'],
                ['label' => 'Nama Partai', 'key' => 'nama_partai'],
                ['label' => 'Kontak Pengusul', 'key' => 'nomor_kontak_narahubung'],
                ['label' => 'Nama Narahubung', 'key' => 'nama_narahubung'],
                ['label' => 'Nomor Kontak Narahubung', 'key' => 'nomor_kontak_narahubung'],
                ['label' => 'Email', 'key' => 'email_narahubung'],
            ],
            2 => [ // DPD
                ['label' => 'Nama Stakeholder', 'key' => 'jenis_stakeholder'],
                ['label' => 'Nama Wilayah', 'key' => 'nama_wilayah'],
                ['label' => 'Nama Pengusul', 'key' => 'nama_pengusul'],
                ['label' => 'Nama Partai', 'key' => 'nama_partai'],
                ['label' => 'Nama Narahubung', 'key' => 'nama_narahubung'],
                ['label' => 'Nomor Kontak Narahubung', 'key' => 'nomor_kontak_narahubung'],
                ['label' => 'Email', 'key' => 'email_narahubung'],
            ],
            3 => [ // KEMENKEU
                ['label' => 'Nama Stakeholder', 'key' => 'jenis_stakeholder'],
                ['label' => 'Nama Pengusul', 'key' => 'nama_pengusul'],
                ['label' => 'Nama Jabatan', 'key' => 'jabatan'],
                ['label' => 'Nama Narahubung', 'key' => 'nama_narahubung'],
                ['label' => 'Nomor Kontak Narahubung', 'key' => 'nomor_kontak_narahubung'],
                ['label' => 'Email', 'key' => 'email_narahubung'],
            ],
            4 => [ // LEMBAGA PEMERINTAH
                ['label' => 'Nama Stakeholder', 'key' => 'jenis_stakeholder'],
                ['label' => 'Nama Lembaga', 'key' => 'nama_lembaga'],
                ['label' => 'Nama Pengusul', 'key' => 'nama_pengusul'],
                ['label' => 'Nama Narahubung', 'key' => 'nama_narahubung'],
                ['label' => 'Nomor Kontak Narahubung', 'key' => 'nomor_kontak_narahubung'],
                ['label' => 'Email', 'key' => 'email_narahubung'],
            ],
            5 => [ // PEMDA
                ['label' => 'Nama Stakeholder', 'key' => 'jenis_stakeholder'],
                ['label' => 'Nama Pemda', 'key' => 'nama_pemda'],
                ['label' => 'Nama Pengusul', 'key' => 'nama_pengusul'],
                ['label' => 'Jabatan', 'key' => 'jabatan'],
                ['label' => 'Nama Narahubung', 'key' => 'nama_narahubung'],
                ['label' => 'Nomor Kontak Narahubung', 'key' => 'nomor_kontak_narahubung'],
                ['label' => 'Email', 'key' => 'email_narahubung'],
            ],
            6 => [ // LEMBAGA PENDIDIKAN
                ['label' => 'Nama Stakeholder', 'key' => 'jenis_stakeholder'],
                ['label' => 'Nama Lembaga', 'key' => 'nama_lembaga'],
                ['label' => 'Nama Narahubung', 'key' => 'nama_narahubung'],
                ['label' => 'Nomor Kontak Narahubung', 'key' => 'nomor_kontak_narahubung'],
                ['label' => 'Email', 'key' => 'email_narahubung'],
            ],
            7 => [ // NGO/YAYASAN
                ['label' => 'Nama Stakeholder', 'key' => 'jenis_stakeholder'],
                ['label' => 'Nama Lembaga', 'key' => 'nama_lembaga'],
                ['label' => 'Nama Narahubung', 'key' => 'nama_narahubung'],
                ['label' => 'Nomor Kontak Narahubung', 'key' => 'nomor_kontak_narahubung'],
                ['label' => 'Email', 'key' => 'email_narahubung'],
            ],
            8 => [ // INTERNAL
                ['label' => 'Nama Stakeholder', 'key' => 'jenis_stakeholder'],
                ['label' => 'Nama Pengusul', 'key' => 'nama_pengusul'],
                ['label' => 'Jabatan', 'key' => 'jabatan'],
                ['label' => 'Nama Narahubung', 'key' => 'nama_narahubung'],
                ['label' => 'Nomor Kontak Narahubung', 'key' => 'nomor_kontak_narahubung'],
                ['label' => 'Email', 'key' => 'email_narahubung'],
            ],
            // Default "lainnya"
            'lainnya' => [
                ['label' => 'Nama Stakeholder', 'key' => 'jenis_stakeholder'],
                ['label' => 'Nama Pengusul', 'key' => 'nama_pengusul'],
                ['label' => 'Nama Narahubung', 'key' => 'nama_narahubung'],
                ['label' => 'Nomor Kontak Narahubung', 'key' => 'nomor_kontak_narahubung'],
                ['label' => 'Email', 'key' => 'email_narahubung'],
            ],
        ];

        // If type is 4, 6, or 7, use nama_lembaga as nama_pengusul for legacy compatibility
        if (in_array($stakeholder->jenis_stakeholder_id, [6, 7])) {
            $stakeholder->nama_pengusul = $stakeholder->nama_lembaga;
        }

        // If type is 3 (KEMENKEU), use nama_pengusul_kemenkeu for frontend (legacy compatibility)
        if ($stakeholder->jenis_stakeholder_id == 3) {
            $stakeholder->nama_pengusul_kemenkeu = $stakeholder->nama_pengusul;
        }

        // If type is 5 (PEMDA), use pemerintah_daerah for frontend (legacy compatibility)
        if ($stakeholder->jenis_stakeholder_id == 5) {
            $stakeholder->pemerintah_daerah = $stakeholder->nama_pemda;
        }

        // If type is 2 (DPD), use nama_partai for frontend (legacy compatibility)
        if ($stakeholder->jenis_stakeholder_id == 2 || $stakeholder->jenis_stakeholder_id == 1) {
            // You may want to eager load partai name if needed
            $stakeholder->nama_partai = null;
            if ($stakeholder->partai_id) {
                $partai = PartaiTJSL::find($stakeholder->partai_id);
                $stakeholder->nama_partai = $partai ? $partai->nama : null;
            }
        }

        // Check if stakeholder is used in proposal_tjsl table
        $isUsed = Proposal::where('stakeholder_id', $id)->exists();

        return Inertia::render('TJSL/StakeholderViewOnly/Detail', [
            'active' => 'stakeholder',
            'data' => $stakeholder,
            'fields' => $fieldsMap[$stakeholder->jenis_stakeholder_id] ?? $fieldsMap['lainnya'],
            'canDelete' => !$isUsed,
        ]);
    }

    public function detailView(Request $request, $id)
    {
        $query = Proposal::query()
            ->select(
                'proposal_tjsl.id',
                'proposal_tjsl.tahun as tahun_penyaluran',
                'proposal_tjsl.no_proposal as nomor_proposal',
                'pl.nama as nama_lembaga_penerima_bantuan',
                'sektor_tsjl.tema as sektor',
                'wilayah_tjsl.nama as wilayah_penyaluran',
                'proposal_tjsl.program_kegiatan as program_kegiatan',
                'at.jumlah_bantuan_disetujui as nominal_bantuan_disetujui',
                'st.status as status',
            )
            ->leftJoin('assessment_tjsl as at', 'proposal_tjsl.id', '=', 'at.proposal_id')
            ->leftJoin('lembaga_penerima_bantuan_tjsl as pl', 'pl.id', '=', 'proposal_tjsl.lembaga_penerima_bantuan_id')
            ->leftJoin('tema_tjsl as sektor_tsjl', 'proposal_tjsl.tema_id', '=', 'sektor_tsjl.id')
            ->leftJoin('wilayah_tjsl', 'proposal_tjsl.wilayah_id', '=', 'wilayah_tjsl.id')
            ->leftJoin('status_tjsl as st', 'proposal_tjsl.status_proposal_id', '=', 'st.id')
            ->where('proposal_tjsl.stakeholder_id', $id);

        if ($request->has('sortColumn') && !empty($request->input('sortColumn'))) {
            $query->orderBy($request->input('sortColumn'), $request->input("sortOrder"));
        } else {
            $query->orderBy('proposal_tjsl.updated_at', "DESC");
        }

        $data = $query->paginate($request->get('per_page', 10));

        // Mengembalikan data dalam format yang sama seperti fungsi `list`
        return [
            'data' => $data
        ];
    }

    public function list(Request $request)
    {
        $query = Stakeholder::query()
            ->select([
                'jenis_stakeholder_tjsl.nama as jenis_stakeholder',
                'stakeholder_tjsl.jenis_stakeholder_id',
                'stakeholder_tjsl.nama_pengusul',
                'stakeholder_tjsl.nama_lembaga',
                'stakeholder_tjsl.nama_narahubung',
                'stakeholder_tjsl.nomor_kontak_narahubung',
                'stakeholder_tjsl.email_narahubung',
                DB::raw('SUM(at.jumlah_bantuan_disetujui) as nominal_bantuan_disetujui'),
                'stakeholder_tjsl.id',
            ])
            ->leftJoin('jenis_stakeholder_tjsl', 'jenis_stakeholder_tjsl.id', '=', 'stakeholder_tjsl.jenis_stakeholder_id')
            ->leftJoin('proposal_tjsl', 'stakeholder_tjsl.id', '=', 'proposal_tjsl.stakeholder_id')
            ->leftJoin('assessment_tjsl as at', 'proposal_tjsl.id', '=', 'at.proposal_id')
            ->groupBy(
                'jenis_stakeholder_tjsl.nama',
                'stakeholder_tjsl.jenis_stakeholder_id',
                'stakeholder_tjsl.nama_pengusul',
                'stakeholder_tjsl.nama_lembaga',
                'stakeholder_tjsl.nama_narahubung',
                'stakeholder_tjsl.nomor_kontak_narahubung',
                'stakeholder_tjsl.email_narahubung',
                'stakeholder_tjsl.updated_at',
                'stakeholder_tjsl.id'
            );

        // Filter by search term if provided
        if ($request->has('search') || !empty($request->input("search"))) {

            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('jenis_stakeholder_tjsl.nama', 'like', '%' . $search . '%')
                    ->orWhere('stakeholder_tjsl.nama_pengusul', 'like', '%' . $search . '%')
                    ->orWhere('stakeholder_tjsl.nama_narahubung', 'like', '%' . $search . '%')
                    ->orWhere('stakeholder_tjsl.nomor_kontak_narahubung', 'like', '%' . $search . '%')
                    ->orWhere('stakeholder_tjsl.email_narahubung', 'like', '%' . $search . '%');
            });
        }

        // Sort by request if exist
        if ($request->has('sortColumn') && !empty($request->input('sortColumn'))) :
            $query->orderBy($request->input('sortColumn'), $request->input("sortOrder"));
        else :
            $query->orderBy('stakeholder_tjsl.updated_at', "DESC");
        endif;

        $data = $query->paginate($request->get('per_page', 10));

        // Adjust nama_pengusul for types 4, 6, 7
        $data->getCollection()->transform(function ($item) {
            if (in_array($item->jenis_stakeholder_id, [6, 7])) {
                $item->nama_pengusul = $item->nama_lembaga;
            }
            return $item;
        });

        return [
            'data' => $data
        ];
    }

    public function store(Request $request)
    {
        $data = $request->input('form', []);

        // Determine stakeholder type (numeric or 'lainnya')
        $stakeholderType = $request->input('jenisStakeholder');

        // Helper to extract value from InputFormWithSuggestion or plain input
        $extractSuggestion = function ($field) use ($data) {
            $val = $data[$field] ?? '';
            if (is_array($val) && isset($val['value'])) {
                return [
                    'id' => $val['id'] ?? 0,
                    'value' => $val['value'],
                ];
            }
            return $val;
        };

        // Map numeric type to string identifier
        $jenisMap = [
            "1" => "dpr",
            "2" => "dpd",
            "3" => "kemenkeu",
            "4" => "lembaga_pemerintah",
            "5" => "pemda",
            "6" => "lembaga_pendidikan",
            "7" => "ngo",
            "8" => "internal",
            "lainnya" => "lainnya",
        ];
        $jenis = $jenisMap[(string)$stakeholderType] ?? "lainnya";


        // Prepare data to store based on type and table columns
        $insertData = [
            'jenis_stakeholder_id' => $stakeholderType,
            'partai_id' => null,
            'komisi' => null,
            'nama_narahubung' => null,
            'nomor_kontak_narahubung' => null,
            'email_narahubung' => null,
            'nama_wilayah' => null,
            'jabatan' => null,
            'nama_lembaga' => null,
            'nama_pengusul' => null,
            'nama_pemda' => null,
        ];

        switch ($jenis) {
            case "dpr":
                $partai = $extractSuggestion("nama_partai");
                $insertData['partai_id'] = $partai;
                $insertData['komisi'] = $data["komisi"] ?? "";
                $insertData['nama_pengusul'] = $data["nama_pengusul"] ?? "";
                $insertData['nama_narahubung'] = $data["nama_narahubung"] ?? "";
                $insertData['nomor_kontak_narahubung'] = $data["nomor_kontak_narahubung"] ?? "";
                $insertData['email_narahubung'] = $data["email"] ?? "";
                break;
            case "dpd":
                $partai = $extractSuggestion("nama_partai");
                $insertData['partai_id'] = $partai;
                $insertData['nama_wilayah'] = $data["nama_wilayah"] ?? "";
                $insertData['nama_pengusul'] = $data["nama_pengusul"] ?? "";
                $insertData['nama_narahubung'] = $data["nama_narahubung"] ?? "";
                $insertData['nomor_kontak_narahubung'] = $data["nomor_kontak_narahubung"] ?? "";
                $insertData['email_narahubung'] = $data["email"] ?? "";
                break;
            case "kemenkeu":
                $insertData['nama_pengusul'] = $data["nama_pengusul_kemenkeu"] ?? "";
                $insertData['jabatan'] = $data["nama_jabatan"] ?? "";
                $insertData['nama_narahubung'] = $data["nama_narahubung"] ?? "";
                $insertData['nomor_kontak_narahubung'] = $data["nomor_kontak_narahubung"] ?? "";
                $insertData['email_narahubung'] = $data["email"] ?? "";
                break;
            case "lembaga_pemerintah":
                $lembaga = $extractSuggestion("nama_lembaga");
                $insertData['nama_lembaga'] = is_array($lembaga) ? $lembaga['value'] : $lembaga;
                $insertData['nama_pengusul'] = $data["nama_pengusul"] ?? "";
                $insertData['nama_narahubung'] = $data["nama_narahubung"] ?? "";
                $insertData['nomor_kontak_narahubung'] = $data["nomor_kontak_narahubung"] ?? "";
                $insertData['email_narahubung'] = $data["email"] ?? "";
                break;
            case "pemda":
                $insertData['nama_pemda'] = $data["pemerintah_daerah"] ?? "";
                $insertData['nama_pengusul'] = $data["nama_pengusul"] ?? "";
                $insertData['jabatan'] = $data["jabatan"] ?? "";
                $insertData['nama_narahubung'] = $data["nama_narahubung"] ?? "";
                $insertData['nomor_kontak_narahubung'] = $data["nomor_kontak_narahubung"] ?? "";
                $insertData['email_narahubung'] = $data["email"] ?? "";
                break;
            case "lembaga_pendidikan":
            case "ngo":
                $lembaga = $extractSuggestion("nama_lembaga");
                $insertData['nama_lembaga'] = is_array($lembaga) ? $lembaga['value'] : $lembaga;
                $insertData['nama_narahubung'] = $data["nama_narahubung"] ?? "";
                $insertData['email_narahubung'] = $data["email"] ?? "";
                $insertData['nomor_kontak_narahubung'] = $data["nomor_kontak_narahubung"] ?? "";
                break;
            case "internal":
                $insertData['nama_pengusul'] = $data["nama_pengusul"] ?? "";
                $insertData['jabatan'] = $data["jabatan"] ?? "";
                $insertData['nama_narahubung'] = $data["nama_narahubung"] ?? "";
                $insertData['nomor_kontak_narahubung'] = $data["nomor_kontak_narahubung"] ?? "";
                $insertData['email_narahubung'] = $data["email"] ?? "";
                break;
            case "lainnya":
            default:
                $insertData['nama_pengusul'] = $data["nama_pengusul"] ?? "";
                $insertData['nama_narahubung'] = $data["nama_narahubung"] ?? "";
                $insertData['nomor_kontak_narahubung'] = $data["nomor_kontak_narahubung"] ?? "";
                $insertData['email_narahubung'] = $data["email"] ?? "";
                break;
        }

        // Save to DB
        try {
            DB::beginTransaction();

            $stakeholder = Stakeholder::create($insertData);

            // Save Log
            $saveLog = $this->saveLog('stakeholder_tjsl', $stakeholder->id, "create new record status : Selesai", Auth::user()->id);

            DB::commit();
            return redirect()->route('tjsl.stakeholder.index')->with('success', 'Data saved successfully!');
        } catch (\Exception $e) {
            DB::rollBack();

            Log::error('Error create Stakeholder: ' . $e->getMessage());

            return redirect()->route("tjsl.stakeholder.index")->with('error', 'Something went wrong!');
        }
    }

    public function edit($id)
    {
        $status = StatusTJSL::where('status', 'Aktif')->first();
        // Get List of Stakeholder Types

        $stakeholder = Stakeholder::findOrFail($id);

        $jenisStakeholder = JenisStakeholder::query(['id', 'nama'])
            ->orderBy('id') // Only active jenis_stakeholder
            ->get()->toArray();

        // Get Partai List
        $partai = PartaiTJSL::query(['id', 'nama'])
            ->orderBy('id')
            ->where('status_id', $status->id) // Only active partai
            ->get()->toArray();

        // array push partai to the beginning of the array
        if (!empty($stakeholder->partai_id) && !in_array($stakeholder->partai_id, array_column($partai, 'id'))) {
            array_unshift($partai, [
                "id" => $stakeholder->partai->id,
                "nama" => $stakeholder->partai->nama,
                "created_at" => $stakeholder->partai->created_at,
                "updated_at" => $stakeholder->partai->updated_at,
                "deleted_at" => $stakeholder->partai->deleted_at,
                "created_by" => $stakeholder->partai->created_by,
                "updated_by" => $stakeholder->partai->updated_by,
                "deleted_by" => $stakeholder->partai->deleted_by
            ]);
        }

        // If type is 4, 6, or 7, pre-populate nama_lembaga for the form
        if (in_array($stakeholder->jenis_stakeholder_id, [4, 6, 7])) {
            // For InputFormWithSuggestion, value should be { id, value }
            $stakeholder->nama_lembaga = [
                'id' => 0,
                'value' => $stakeholder->nama_lembaga,
            ];
        }

        return Inertia::render('TJSL/Stakeholder/Edit', [
            'active' => 'stakeholder',
            'jenisStakeholder' => $jenisStakeholder,
            'partai' => $partai,
            'stakeholder' => $stakeholder,
        ]);
    }

    public function update(Request $request)
    {
        $data = $request->input('form', []);
        $id = $request->input('id');
        $stakeholderType = $request->input('jenisStakeholder');

        $extractSuggestion = function ($field) use ($data) {
            $val = $data[$field] ?? '';
            if (is_array($val) && isset($val['value'])) {
                return [
                    'id' => $val['id'] ?? 0,
                    'value' => $val['value'],
                ];
            }
            return $val;
        };

        $jenisMap = [
            "1" => "dpr",
            "2" => "dpd",
            "3" => "kemenkeu",
            "4" => "lembaga_pemerintah",
            "5" => "pemda",
            "6" => "lembaga_pendidikan",
            "7" => "ngo",
            "8" => "internal",
            "lainnya" => "lainnya",
        ];
        $jenis = $jenisMap[(string)$stakeholderType] ?? "lainnya";

        $updateData = [
            'jenis_stakeholder_id' => $stakeholderType,
            'partai_id' => null,
            'komisi' => null,
            'nama_narahubung' => null,
            'nomor_kontak_narahubung' => null,
            'email_narahubung' => null,
            'nama_wilayah' => null,
            'jabatan' => null,
            'nama_lembaga' => null,
            'nama_pengusul' => null,
            'nama_pemda' => null,
        ];

        switch ($jenis) {
            case "dpr":
                $partai = $extractSuggestion("nama_partai");
                $updateData['partai_id'] = $partai;
                $updateData['komisi'] = $data["komisi"] ?? "";
                $updateData['nama_pengusul'] = $data["nama_pengusul"] ?? "";
                $updateData['nama_narahubung'] = $data["nama_narahubung"] ?? "";
                $updateData['nomor_kontak_narahubung'] = $data["nomor_kontak_narahubung"] ?? "";
                $updateData['email_narahubung'] = $data["email"] ?? "";
                break;
            case "dpd":
                $partai = $extractSuggestion("nama_partai");
                $updateData['partai_id'] = $partai;
                $updateData['nama_wilayah'] = $data["nama_wilayah"] ?? "";
                $updateData['nama_pengusul'] = $data["nama_pengusul"] ?? "";
                $updateData['nama_narahubung'] = $data["nama_narahubung"] ?? "";
                $updateData['nomor_kontak_narahubung'] = $data["nomor_kontak_narahubung"] ?? "";
                $updateData['email_narahubung'] = $data["email"] ?? "";
                break;
            case "kemenkeu":
                $updateData['nama_pengusul'] = $data["nama_pengusul_kemenkeu"] ?? "";
                $updateData['jabatan'] = $data["nama_jabatan"] ?? "";
                $updateData['nama_narahubung'] = $data["nama_narahubung"] ?? "";
                $updateData['nomor_kontak_narahubung'] = $data["nomor_kontak_narahubung"] ?? "";
                $updateData['email_narahubung'] = $data["email"] ?? "";
                break;
            case "lembaga_pemerintah":
                $lembaga = $extractSuggestion("nama_lembaga");
                $updateData['nama_lembaga'] = is_array($lembaga) ? $lembaga['value'] : $lembaga;
                $updateData['nama_pengusul'] = $data["nama_pengusul"] ?? "";
                $updateData['nama_narahubung'] = $data["nama_narahubung"] ?? "";
                $updateData['nomor_kontak_narahubung'] = $data["nomor_kontak_narahubung"] ?? "";
                $updateData['email_narahubung'] = $data["email"] ?? "";
                break;
            case "pemda":
                $updateData['nama_pemda'] = $data["pemerintah_daerah"] ?? "";
                $updateData['nama_pengusul'] = $data["nama_pengusul"] ?? "";
                $updateData['jabatan'] = $data["jabatan"] ?? "";
                $updateData['nama_narahubung'] = $data["nama_narahubung"] ?? "";
                $updateData['nomor_kontak_narahubung'] = $data["nomor_kontak_narahubung"] ?? "";
                $updateData['email_narahubung'] = $data["email"] ?? "";
                break;
            case "lembaga_pendidikan":
            case "ngo":
                $lembaga = $extractSuggestion("nama_lembaga");
                $updateData['nama_lembaga'] = is_array($lembaga) ? $lembaga['value'] : $lembaga;
                $updateData['nama_narahubung'] = $data["nama_narahubung"] ?? "";
                $updateData['email_narahubung'] = $data["email"] ?? "";
                $updateData['nomor_kontak_narahubung'] = $data["nomor_kontak_narahubung"] ?? "";
                break;
            case "internal":
                $updateData['nama_pengusul'] = $data["nama_pengusul"] ?? "";
                $updateData['jabatan'] = $data["jabatan"] ?? "";
                $updateData['nama_narahubung'] = $data["nama_narahubung"] ?? "";
                $updateData['nomor_kontak_narahubung'] = $data["nomor_kontak_narahubung"] ?? "";
                $updateData['email_narahubung'] = $data["email"] ?? "";
                break;
            case "lainnya":
            default:
                $updateData['nama_pengusul'] = $data["nama_pengusul"] ?? "";
                $updateData['nama_narahubung'] = $data["nama_narahubung"] ?? "";
                $updateData['nomor_kontak_narahubung'] = $data["nomor_kontak_narahubung"] ?? "";
                $updateData['email_narahubung'] = $data["email"] ?? "";
                break;
        }

        try {
            DB::beginTransaction();

            $stakeholder = Stakeholder::findOrFail($id);
            $stakeholder->update($updateData);

            // Save Log
            $saveLog = $this->saveLog('stakeholder_tjsl', $stakeholder->id, "update record status : Selesai", Auth::user()->id);

            DB::commit();
            return redirect()->route('tjsl.stakeholder.index')->with('success', 'Data updated successfully!');
        } catch (\Exception $e) {
            DB::rollBack();

            Log::error('Error update Stakeholder: ' . $e->getMessage());

            return redirect()->route("tjsl.stakeholder.index")->with('error', 'Something went wrong!');
        }
    }

    public function getSuggestion(Request $request)
    {
        $search = $request->input('search', '');

        $results = DB::table('lembaga_penerima_bantuan_tjsl')
            ->select('id', 'nama')
            ->when($search, function ($query, $search) {
                $query->where('nama', 'like', '%' . $search . '%');
            })
            ->orderBy('nama')
            ->get();

        // Adjust return: array of { id, name }
        $data = $results->map(function ($item) {
            return [
                'id' => $item->id,
                'name' => $item->nama,
            ];
        })->values();

        return response()->json($data);
    }

    public function getHistoryLogs($id)
    {
        $query = LogHistoryTjsl::where('ids_primary_module', $id)->where("modules", "stakeholder_tjsl")->orderBy("created_at", "DESC")->get();

        return [
            'data' => $query
        ];
    }

    public function delete($id)
    {
        $stakeholder = Stakeholder::find($id);

        if (!$stakeholder) return;

        DB::beginTransaction();
        try {
            // Delete Proposal
            $stakeholder->delete();

            DB::commit();

            return true;
        } catch (\Exception $e) {
            DB::rollback();
            Log::error('Error deleting proposal: ' . $e->getMessage());
            return false;
        }
    }
}
