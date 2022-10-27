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
        'pemantauan_percentage' => 0,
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
        $totalRecap = [
            'allocation' => 0,
            'commitment' => 0,
            'realization' => 0,
        ];

        $TOTAL_BUDGET = [
            'phase' => '',
            'commitment' => 0,
            'commitment_percentage' => 0,
            'realization' => 0,
            'realization_percentage' => 0,
        ];
    
        $totalPhase = [
            'total_per_sector' => [],
            'commitment_total' => 0,
            'realization_total' => 0
        ];

        $sectorData = ['sectors' => []];

        foreach ($data as $sector) {
            $sector['index'] = []; 
            $sector['recap'] = []; 
            $sector['budget'] = [];
            
            $sector['index'] = array_merge($sector['index'], self::STATUS_SECTOR);
            $sector['recap'] = array_merge($sector['recap'], self::STATUS_SECTOR_RECAP);

            $totalRecap['allocation'] += $sector->budget_amount ?? 0;
            
            $counter = 0;

            $sectorPhase = [];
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

                $sector['index']['pemantauan'] += (int)$proposal['program_monitoring_count'];
                
                $sector['index']['pemantauan_percentage'] += $proposal['program_monitoring'] ? $proposal['program_monitoring']['progress'] : 0;

                // Recap Report
                $sector['recap']['allocation'] += $proposal['proposed_budget'] ?? 0;

                foreach ($proposal['proposal_memo'] as $propMemo) {
                    // Recap Report
                    $sector['recap']['realization'] += $propMemo['budget_realization'] ?? 0;
                    
                    $sector['recap']['commitment'] += $propMemo['distribution_memo']['commitment'] ?? 0;

                    // Budget Report
                    array_push($sectorPhase, 
                        (object) [
                            'phase' => $propMemo['distribution_memo']['batch'] ?? "-", 
                            'commitment' => $propMemo['distribution_memo']['commitment'] ?? 0,
                            'realization' => $propMemo['budget_realization'] ?? 0,
                        ]);

                    $totalRecap['realization'] += $sector['budget']['realization'] ?? 0;
                    $totalRecap['commitment'] += $sector['budget']['commitment'] ?? 0;
                }
            }

            // Index Count Proposals on Sectors
            $sector['index']['pemantauan_percentage'] = $sector['index']['pemantauan_percentage'] / ($counter == 0 ? 1 : $counter);

            unset($sector['proposals'], $sector['description'], $sector['budget_amount'], $sector['year']);
            $sector['budget']['sectorBudget'] = $sectorPhase;
            array_push($sectorData['sectors'], $sector);
        }
        
        foreach ($sectorData['sectors'] as $sector) {
            foreach ($sector['budget']['sectorBudget'] as $phase) {
                $phaseData = array_merge($TOTAL_BUDGET, (array) $phase);

                $found = false;
                foreach ($totalPhase['total_per_sector'] as &$item) {
                    if ($item['phase'] == $phaseData['phase']) {
                        $item['commitment'] += $phaseData['commitment'];
                        $item['realization'] += $phaseData['realization'];
                        
                        $found = true;
                    }
                }
                if (!$found) array_push($totalPhase['total_per_sector'], $phaseData);
   
                $totalPhase['realization_total'] += (int)$phaseData['realization'] ?? 0;
                $totalPhase['commitment_total'] += (int)$phaseData['commitment'] ?? 0;
            }
        }
        foreach ($totalPhase['total_per_sector'] as &$phase) {
            $phase['commitment_percentage'] = $phase['commitment'] * 100 / ($totalPhase['commitment_total'] == 0 ? 1 : $totalPhase['commitment_total']);
            $phase['realization_percentage'] = $phase['realization'] * 100 / ($totalPhase['realization_total'] == 0 ? 1 : $totalPhase['realization_total']);
        }

        $sectorData['total'] = [
            'total_per_sector' => $totalPhase['total_per_sector'],
            'commitmentTotal' => $totalPhase['commitment_total'],
            'realizationTotal' => $totalPhase['realization_total'],
            'commitment_total_percentage' => $totalPhase['commitment_total'] > 0 ? 100 : 0,
            'realization_total_percentage' => $totalPhase['realization_total'] > 0 ? 100 : 0,
        ];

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
            ->with([
                'proposals.programMonitoring' => function ($query) {
                    $query->select('*');
                },
                'proposals' => function ($query) {
                    $query->withCount([
                        'programMonitoring'
                    ]);
                },
            ])
            ->when($request->search, function($query, $search) {
                return $query->where('sectors.name', 'like', "%{$search}%");
            })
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