<?php

namespace App\Domain\Report\Applications;

use App\Domain\MasterData\Models\Sector;
use App\Http\Requests\DataTableRequest;
use App\Shareds\Paginator;

class ReportSectorApplication
{
    public function __construct(
        private Sector $sector
    )
    {
    }

    const STATUS_SECTOR = [
        'FSA' => 0, 
        'SURVEY' => 0,
        'ASSESSMENT' => 0,
        'MEMO' => 0,
        'FPKK' => 0,
        'PKS' => 0,
        'BAST' => 0,
        'SPM' => 0,
        'pemantauan' => 0,
    ];

    const STATUS_SECTOR_BUDGET = [
        'batch_1' => [
            'commitment' => 0,
            'realization' => 0,
        ],
        'batch_2' => [
            'commitment' => 0,
            'realization' => 0,
        ],
        'batch_3' => [
            'commitment' => 0,
            'realization' => 0,
        ]
    ];

    const TOTAL_BUDGET = [
        'name' => '',
        'commitment' => 0,
        'commitment_percentage' => 0,
        'realization' => 0,
        'realization_percentage' => 0,
    ];

    const STATUS_SECTOR_RECAP = [
        'allocation' => 0,
        'allocation_percentage' => 0,
        'commitment' => 0,
        'commitment_percentage' => 0,
        'realization' => 0,
        'realization_percentage' => 0,
    ];

    /**
     * Menghitung semua data berdasarkan sector
     *
     * @param array $data
     * @return array
     */
    public function statistic(array $data): array 
    {
        $sectorData = [];

        $total = [
            'total_per_sector' => [
                self::TOTAL_BUDGET, 
                self::TOTAL_BUDGET, 
                self::TOTAL_BUDGET, 
            ],
            'commitment_total' => 0,
            'realization_total' => 0
        ];
        $totalRecap = [
            'allocation' => 0,
            'commitment' => 0,
            'realization' => 0,
        ];
        
        $total['total_per_sector'][0]['name'] = 'Tahap 1';
        $total['total_per_sector'][1]['name'] = 'Tahap 2';
        $total['total_per_sector'][2]['name'] = 'Tahap 3';

        $sectorData = ['sectors' => []];

        foreach ($data as $sector) {
            $sector['index'] = []; 
            $sector['recap'] = []; 
            $sector['budget'] = [];
            
            $sector['index'] = array_merge($sector['index'], self::STATUS_SECTOR);
            $sector['recap'] = array_merge($sector['recap'], self::STATUS_SECTOR_RECAP);
            $sector['budget'] = array_merge($sector['budget'], self::STATUS_SECTOR_BUDGET);

            $counter = 0;

            foreach ($sector['proposals'] as $proposal) {
                // Index Count Proposals on Sectors
                $counter++;

                if ($proposal['phase'] != 'DONE')
                    $sector['index'][$proposal['phase']]++;

                $sector['index']['MEMO'] += count($proposal['proposal_memo']);

                $sector['index']['FPKK'] += $proposal['fpkk'] ? 1 : 0;

                $sector['index']['PKS'] += count($proposal['pks']);

                $sector['index']['BAST'] += $proposal['bast'] ? count($proposal['bast']) : 0;
            
                $sector['index']['SPM'] += $proposal['spm'] ? 1 : 0;

                $sector['index']['pemantauan'] += $proposal['program_monitoring'] ? $proposal['program_monitoring']['progress'] : 0;

                // Recap Report
                $sector['recap']['allocation'] += $proposal['proposed_budget'] ?? 0;
                
                $tahap = 1;
                foreach ($proposal['proposal_memo'] as $propMemo) {
                    // Recap Report
                    $sector['recap']['realization'] += $propMemo['budget_realization'] ?? 0;
                    
                    $sector['recap']['commitment'] += $propMemo['distribution_memo']['commitment'] ?? 0;

                    // Budget Report
                    if ($tahap <= 3) {
                        $sector['budget']["batch_{$tahap}"]['realization'] = (int)$propMemo['budget_realization'] ?? 0;
                        $total['total_per_sector'][$tahap-1]["realization"] += (int)$propMemo['budget_realization'] ?? 0;
                        $total['realization_total'] += (int)$propMemo['budget_realization'] ?? 0;
                        
                        $sector['budget']["batch_{$tahap}"]['commitment'] = (int)$propMemo['distribution_memo']['commitment'] ?? 0;
                        $total['total_per_sector'][$tahap-1]["commitment"] += (int)$propMemo['distribution_memo']['commitment'] ?? 0;
                        $total['commitment_total'] += (int)$propMemo['distribution_memo']['commitment'] ?? 0;
                    }
                    $tahap++;

                    $totalRecap['allocation'] += $sector['budget']['allocation'] ?? 0;
                    $totalRecap['realization'] += $sector['budget']['realization'] ?? 0;
                    $totalRecap['commitment'] += $sector['budget']['commitment'] ?? 0;
                }
            }

            // Index Count Proposals on Sectors
            $sector['index']['pemantauan'] = $sector['index']['pemantauan'] / ($counter == 0 ? 1 : $counter);

            unset($sector['proposals'], $sector['description'], $sector['budget_amount'], $sector['year']);
            array_push($sectorData['sectors'], $sector);
        }
        $sectorData['total'] = $total;

        foreach ($sectorData['sectors'] as &$sector) {
            $sector['recap']['allocation_percentage'] += $sector['recap']['allocation'] / ($totalRecap['allocation'] == 0 ? 1 : $totalRecap['allocation']) * 100;
            $sector['recap']['realization_percentage'] += $sector['recap']['realization'] / ($totalRecap['realization'] == 0 ? 1 : $totalRecap['realization']) * 100;
            $sector['recap']['commitment_percentage'] += $sector['recap']['commitment'] / ($totalRecap['commitment'] == 0 ? 1 : $totalRecap['commitment']) * 100;
        }
        
        return $sectorData;
    }

    /**
     * Get All Sector with proposals
     * 
     * @param DataTableRequest $request
     * @return array
     */
    public function getSectorWithProposal(DataTableRequest $request): array
    {
        $batch = getValueOrDefault($request->batch, [], 0);
        $subBatch = getValueOrDefault($request->sub_batch, [], 0);
        
        $queryData = $this->sector
            ->has('proposals')
            ->with('proposals.fpkk', 'proposals.pks', 'proposals.bast', 'proposals.spm', 'proposals.proposalMemo.distributionMemo')
            ->when($request->search, function($query, $search) {
                return $query->where('sectors.name', 'like', "%{$search}%");
            })
            ->with([
                'proposals.programMonitoring' => function ($query) {
                    $query->select('*');
                }
            ])
            ->when($request->year, function ($query, $year) {
                return $query->whereHas('proposals.proposalMemo.distributionMemo', function ($query) use ($year) {
                    return $query->where('year', $year);
                });
            })
            ->when($request->year && $request->batch, function ($query) use ($batch) {
                return $query->whereHas('proposals.proposalMemo.distributionMemo', function ($query) use ($batch) {
                    if ($batch == 1) 
                        return $query->whereMonth('created_at', '>=', '1')->whereMonth('created_at', '<=', '3');
                    else if ($batch == 2)
                        return $query->whereMonth('created_at', '>=', '4')->whereMonth('created_at', '<=', '6');
                    else if ($batch == 3)
                        return $query->whereMonth('created_at', '>=', '7')->whereMonth('created_at', '<=', '9');
                    else if ($batch == 4)
                        return $query->whereMonth('created_at', '>=', '10')->whereMonth('created_at', '<=', '12');
                    else 
                        return $query->whereMonth('created_at', '=', '13');
                });
            })
            ->when($request->year && $request->batch && $request->sub_batch, function ($query) use ($subBatch) {
                return $query->whereHas('proposals.proposalMemo.distributionMemo', function ($query) use ($subBatch) {
                    return $query->whereMonth('created_at', '=', $subBatch * 3 + 1);
                });
            })
            ->get()
            ->toArray();

        return $this->statistic($queryData);
    }
}