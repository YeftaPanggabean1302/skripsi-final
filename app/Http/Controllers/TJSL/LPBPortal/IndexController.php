<?php

namespace App\Http\Controllers\TJSL\LPBPortal;

use App\Domain\IAM\Models\User;
use App\Domain\MasterData\Models\Beneficiary;
use App\Domain\Proposal\Enums\ProposalPhaseType;
use App\Domain\Proposal\Models\Assessment;
use App\Domain\Proposal\Models\Fsa;
use App\Domain\Proposal\Models\Proposal;
use App\Domain\Proposal\Models\Survey;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class IndexController extends Controller
{
    /**
     * Halaman utama portal LPB — menampilkan ringkasan proposal
     */
    public function dashboard()
    {
        /** @var User $user */
        $user = Auth::user();

        $beneficiary = $user->beneficiary;

        if (!$beneficiary) {
            return redirect('/tjsl')->withErrors(['error' => 'Akun ini belum dikaitkan dengan Lembaga Penerima Bantuan.']);
        }

        $proposals = Proposal::where('beneficiary_id', $beneficiary->id)
            ->withoutTrashed()
            ->get();

        $summary = [
            'total'    => $proposals->count(),
            'aktif'    => $proposals->whereNotIn('phase', [ProposalPhaseType::DONE, ProposalPhaseType::REJECTED])->count(),
            'selesai'  => $proposals->where('phase', ProposalPhaseType::DONE)->count(),
            'ditolak'  => $proposals->where('phase', ProposalPhaseType::REJECTED)->count(),
        ];

        return Inertia::render('TJSL/LPBPortal/Dashboard', [
            'active'      => 'lpb-portal',
            'beneficiary' => $beneficiary,
            'summary'     => $summary,
        ]);
    }

    /**
     * API: Daftar proposal milik LPB yang login
     */
    public function proposalList(Request $request)
    {
        /** @var User $user */
        $user = Auth::user();
        $beneficiary = $user->beneficiary;

        if (!$beneficiary) {
            return response()->json(['data' => []]);
        }

        $query = Proposal::where('beneficiary_id', $beneficiary->id)
            ->withoutTrashed()
            ->select('id', 'proposal_number', 'title', 'phase', 'is_rejected', 'created_at', 'updated_at');

        if ($request->has('search') && !empty($request->search)) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('proposal_number', 'like', "%{$search}%")
                  ->orWhere('title', 'like', "%{$search}%");
            });
        }

        $query->orderBy('updated_at', 'desc');

        $data = $query->paginate($request->get('per_page', 10));

        $data->getCollection()->transform(function ($proposal) {
            return [
                'id'               => $proposal->id,
                'proposal_number'  => $proposal->proposal_number,
                'title'            => $proposal->title,
                'phase'            => $proposal->phase,
                'phase_label'      => $this->getPhaseLabel($proposal->phase, $proposal->is_rejected),
                'status'           => $proposal->is_rejected ? 'Ditolak' : $this->getPhaseLabel($proposal->phase, $proposal->is_rejected),
                'created_at'       => $proposal->created_at,
                'updated_at'       => $proposal->updated_at,
            ];
        });

        return ['data' => $data];
    }

    /**
     * Detail proposal dengan timeline tahapan
     */
    public function proposalDetail($id)
    {
        /** @var User $user */
        $user = Auth::user();
        $beneficiary = $user->beneficiary;

        if (!$beneficiary) {
            return redirect()->route('tjsl.lpb-portal.dashboard');
        }

        $proposal = Proposal::where('beneficiary_id', $beneficiary->id)
            ->withoutTrashed()
            ->with(['fsa', 'survey', 'assessment', 'pks', 'fpkk', 'bast', 'spm'])
            ->findOrFail($id);

        $timeline = $this->buildTimeline($proposal);

        return Inertia::render('TJSL/LPBPortal/ProposalDetail', [
            'active'          => 'lpb-portal',
            'proposal'        => [
                'id'              => $proposal->id,
                'proposal_number' => $proposal->proposal_number,
                'title'           => $proposal->title,
                'phase'           => $proposal->phase,
                'phase_label'     => $this->getPhaseLabel($proposal->phase, $proposal->is_rejected),
                'proposed_budget' => $proposal->proposed_budget,
                'approved_budget' => $proposal->approved_budget,
                'is_rejected'     => $proposal->is_rejected,
                'created_at'      => $proposal->created_at,
            ],
            'timeline'        => $timeline,
            'beneficiary'     => $beneficiary,
        ]);
    }

    /**
     * Membangun data timeline untuk ditampilkan di frontend
     */
    private function buildTimeline(Proposal $proposal): array
    {
        $steps = [
            [
                'key'    => 'proposal',
                'label'  => 'Proposal Masuk',
                'icon'   => 'file',
                'done'   => true,
                'date'   => $proposal->created_at?->format('d M Y'),
                'status' => 'Selesai',
            ],
            [
                'key'    => 'fsa',
                'label'  => 'FSA (Field Site Assessment)',
                'icon'   => 'search',
                'done'   => $proposal->fsa !== null,
                'date'   => $proposal->fsa?->date ?? null,
                'status' => $proposal->fsa?->status ?? 'Belum Dimulai',
            ],
        ];

        // Survei (opsional — hanya jika need_a_survey = true)
        if ($proposal->need_a_survey) {
            $steps[] = [
                'key'    => 'survey',
                'label'  => 'Survei Lapangan',
                'icon'   => 'map',
                'done'   => $proposal->survey !== null,
                'date'   => $proposal->survey?->tanggal_survei ?? null,
                'status' => $proposal->survey?->status ?? 'Belum Dimulai',
            ];
        }

        $steps[] = [
            'key'    => 'assessment',
            'label'  => 'Assessment',
            'icon'   => 'clipboard',
            'done'   => $proposal->assessment !== null,
            'date'   => $proposal->assessment?->tanggal_assessment ?? null,
            'status' => $proposal->assessment?->status ?? 'Belum Dimulai',
        ];

        $steps[] = [
            'key'    => 'pks',
            'label'  => 'Penandatanganan PKS',
            'icon'   => 'pen',
            'done'   => $proposal->pks->isNotEmpty(),
            'date'   => $proposal->pks->first()?->tanggal ?? null,
            'status' => $proposal->pks->isNotEmpty() ? 'Selesai' : 'Belum Dimulai',
        ];

        $steps[] = [
            'key'    => 'fpkk',
            'label'  => 'Pencairan Dana (FPKK)',
            'icon'   => 'dollar',
            'done'   => $proposal->fpkk->isNotEmpty(),
            'date'   => $proposal->fpkk->first()?->tanggal ?? null,
            'status' => $proposal->fpkk->isNotEmpty() ? 'Selesai' : 'Belum Dimulai',
        ];

        $steps[] = [
            'key'    => 'spm',
            'label'  => 'SPM / PUM',
            'icon'   => 'receipt',
            'done'   => $proposal->spm->isNotEmpty(),
            'date'   => $proposal->spm->first()?->tanggal ?? null,
            'status' => $proposal->spm->isNotEmpty() ? 'Selesai' : 'Belum Dimulai',
        ];

        $steps[] = [
            'key'    => 'bast',
            'label'  => 'Serah Terima (BAST)',
            'icon'   => 'handshake',
            'done'   => $proposal->bast->isNotEmpty(),
            'date'   => $proposal->bast->first()?->tanggal_bast ?? null,
            'status' => $proposal->bast->isNotEmpty() ? 'Selesai' : 'Belum Dimulai',
            'final'  => true,
        ];

        return $steps;
    }

    /**
     * Helper: label fase proposal
     */
    private function getPhaseLabel(string $phase, bool $isRejected): string
    {
        if ($isRejected) return 'Ditolak';

        return match ($phase) {
            ProposalPhaseType::FSA        => 'FSA',
            ProposalPhaseType::SURVEY      => 'Survei',
            ProposalPhaseType::ASSESSMENT  => 'Assessment',
            ProposalPhaseType::DONE        => 'Selesai',
            ProposalPhaseType::REJECTED    => 'Ditolak',
            default                        => ucfirst(strtolower($phase)),
        };
    }
}
