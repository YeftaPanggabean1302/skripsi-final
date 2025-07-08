<?php

namespace App\Http\Controllers\TJSL\FPKK;

use App\Domain\TJSL\MasterData\Models\Proposal;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;

class IndexController extends Controller
{
    public function index(Request $request)
    {
        return Inertia::render('TJSL/MasterData/FPKK/Index', [
            'active' => 'fpkk',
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
                        'data_nama_assessment' => $proposal->assessment ? $proposal->assessment->nama : '-',
                        'data_nama_lembaga' => $namaLembaga,
                        'data_nilai_pencairan' => $proposal->assessment ? $proposal->assessment->jumlah_bantuan_disetujui : null,
                        'data_termin' => $proposal->assessment ? $proposal->assessment->termin : null,
                        'data_pic_name' => $namaPIC,
                    ];
                }
            });

        return Inertia::render('TJSL/MasterData/FPKK/Create', [
            'active' => 'fpkk',
            'proposals' => $proposalOptions, // <-- pass proposals to page
        ]);
    }
}
