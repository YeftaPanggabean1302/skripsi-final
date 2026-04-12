<?php

namespace App\Http\Controllers\TJSL\LPBPortal;

use App\Http\Controllers\Controller;
use App\Domain\TJSL\MasterData\Models\Proposal;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;

class IndexController extends Controller
{
    public function dashboard(Request $request)
    {
        $user = Auth::user();
        $proposals = collect();
        
        if ($user && $user->beneficiary_id) {
            $proposals = Proposal::with(['status', 'tema'])->where('lembaga_penerima_bantuan_id', $user->beneficiary_id)->latest()->get();
        }

        $totalProposals = $proposals->count();
        $completedProposals = $proposals->filter(function($p) {
            return $p->status && strtolower($p->status->status) === 'selesai';
        })->count();
        $activeProposals = $totalProposals - $completedProposals;

        $recentProposals = $proposals->take(5)->map(function($p) {
            return [
                'id' => $p->id,
                'no_proposal' => $p->no_proposal,
                'judul_kegiatan' => $p->judul_kegiatan ?? $p->judul_program ?? '-',
                'tema' => $p->tema ? $p->tema->nama : '-',
                'status' => $p->status ? $p->status->status : 'Draft',
                'tanggal' => $p->created_at ? $p->created_at->format('d M Y') : '-',
            ];
        });

        return Inertia::render('TJSL/LPBPortal/Dashboard', [
            'active' => 'lpb-portal',
            'stats' => [
                'total' => $totalProposals,
                'active' => $activeProposals,
                'completed' => $completedProposals,
            ],
            'recent_proposals' => $recentProposals,
        ]);
    }

    public function proposalList(Request $request)
    {
        $user = Auth::user();
        $query = Proposal::with(['status', 'tema']);
        
        if ($user && $user->beneficiary_id) {
            $query->where('lembaga_penerima_bantuan_id', $user->beneficiary_id);
        } else {
            $query->where('id', 0); // No beneficiary id mapped
        }

        $proposals = $query->latest()->get()->map(function($p) {
            return [
                'id' => $p->id,
                'no_proposal' => $p->no_proposal,
                'judul_kegiatan' => $p->judul_kegiatan ?? $p->judul_program ?? '-',
                'tema' => $p->tema ? $p->tema->nama : '-',
                'status' => $p->status ? $p->status->status : 'Draft',
                'tanggal' => $p->created_at ? $p->created_at->format('d M Y') : '-',
            ];
        });

        return Inertia::render('TJSL/LPBPortal/Proposals', [
            'active' => 'lpb-portal',
            'proposals' => $proposals,
        ]);
    }

    public function create()
    {
        return Inertia::render('TJSL/LPBPortal/ProposalCreate');
    }

    public function store(Request $request)
    {
        // Placeholder for store proposal from LPB side
        return redirect()->back();
    }

    public function proposalDetail($id)
    {
        $proposal = Proposal::with([
            'fsaOne.status',
            'fsaOne.surveyOne.status',
            'assessment.status',
            'suratPernyataan.status',
            'suratPernyataan.perjanjianKerjaSama.status',
            'fpkk.status',
            'spmPum.status',
            'bast.status',
            'lembagaPenerimaBantuan',
            'tema',
        ])->findOrFail($id);

        $documents = [
            [
                'id' => 1,
                'name' => 'Form Screening Awal (FSA)',
                'status' => $proposal->fsaOne ? ($proposal->fsaOne->status ? $proposal->fsaOne->status->status : 'Draft') : 'Belum Tersedia',
                'date' => $proposal->fsaOne && $proposal->fsaOne->updated_at ? $proposal->fsaOne->updated_at->format('d M Y') : null,
            ],
            [
                'id' => 2,
                'name' => 'Survei',
                'status' => ($proposal->fsaOne && $proposal->fsaOne->surveyOne) ? ($proposal->fsaOne->surveyOne->status ? $proposal->fsaOne->surveyOne->status->status : 'Draft') : 'Belum Tersedia',
                'date' => ($proposal->fsaOne && $proposal->fsaOne->surveyOne && $proposal->fsaOne->surveyOne->updated_at) ? $proposal->fsaOne->surveyOne->updated_at->format('d M Y') : null,
            ],
            [
                'id' => 3,
                'name' => 'Assessment',
                'status' => $proposal->assessment ? ($proposal->assessment->status ? $proposal->assessment->status->status : 'Draft') : 'Belum Tersedia',
                'date' => $proposal->assessment && $proposal->assessment->updated_at ? $proposal->assessment->updated_at->format('d M Y') : null,
            ],
            [
                'id' => 4,
                'name' => 'Surat Pernyataan',
                'status' => $proposal->suratPernyataan ? ($proposal->suratPernyataan->status ? $proposal->suratPernyataan->status->status : 'Draft') : 'Belum Tersedia',
                'date' => $proposal->suratPernyataan && $proposal->suratPernyataan->updated_at ? $proposal->suratPernyataan->updated_at->format('d M Y') : null,
            ],
            [
                'id' => 5,
                'name' => 'Perjanjian Kerja Sama (PKS)',
                'status' => ($proposal->suratPernyataan && $proposal->suratPernyataan->perjanjianKerjaSama) ? ($proposal->suratPernyataan->perjanjianKerjaSama->status ? $proposal->suratPernyataan->perjanjianKerjaSama->status->status : 'Draft') : 'Belum Tersedia',
                'date' => ($proposal->suratPernyataan && $proposal->suratPernyataan->perjanjianKerjaSama && $proposal->suratPernyataan->perjanjianKerjaSama->updated_at) ? $proposal->suratPernyataan->perjanjianKerjaSama->updated_at->format('d M Y') : null,
            ],
            [
                'id' => 6,
                'name' => 'FPKK',
                'status' => $proposal->fpkk ? ($proposal->fpkk->status ? $proposal->fpkk->status->status : 'Draft') : 'Belum Tersedia',
                'date' => $proposal->fpkk && $proposal->fpkk->updated_at ? $proposal->fpkk->updated_at->format('d M Y') : null,
            ],
            [
                'id' => 7,
                'name' => 'SPM / PUM',
                'status' => $proposal->spmPum ? ($proposal->spmPum->status ? $proposal->spmPum->status->status : 'Draft') : 'Belum Tersedia',
                'date' => $proposal->spmPum && $proposal->spmPum->updated_at ? $proposal->spmPum->updated_at->format('d M Y') : null,
            ],
            [
                'id' => 8,
                'name' => 'BAST',
                'status' => $proposal->bast ? ($proposal->bast->status ? $proposal->bast->status->status : 'Draft') : 'Belum Tersedia',
                'date' => $proposal->bast && $proposal->bast->updated_at ? $proposal->bast->updated_at->format('d M Y') : null,
            ],
        ];

        return Inertia::render('TJSL/LPBPortal/ProposalDetail', [
            'active' => 'lpb-portal',
            'proposal' => [
                'id' => $proposal->id,
                'no_proposal' => $proposal->no_proposal,
                'judul_kegiatan' => $proposal->judul_kegiatan ?? $proposal->judul_program ?? '-',
                'lembaga' => $proposal->lembagaPenerimaBantuan ? $proposal->lembagaPenerimaBantuan->nama : '-',
                'tema' => $proposal->tema ? $proposal->tema->nama : '-',
                'status_proposal' => $proposal->status ? $proposal->status->status : '-',
            ],
            'documents' => $documents,
        ]);
    }
}
