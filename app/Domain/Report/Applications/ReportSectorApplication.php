<?php

namespace App\Domain\Report\Applications;

use App\Domain\MasterData\Models\Sector;
use App\Domain\Proposal\Enums\ProposalPhaseType;
use App\Domain\Proposal\Enums\ProposalStatus;
use App\Domain\Proposal\Enums\ProposalType;
use App\Http\Requests\DataTableRequest;

class ReportSectorApplication
{
    public function __construct(
        private Sector $sector
    )
    {
    }

    const ALLOW_TO_SORT_AND_SEARCH = [
        'name'
    ];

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

            $totalRecap['allocation'] += $sector['budget_amount'] ?? 0;
            
            $counter = 0;
            
            $sector['index']['FSA'] = $sector['fsa_count'];
            $sector['index']['ASSESSMENT'] = $sector['assessment_count'];
            $sector['index']['SURVEY'] = $sector['survey_count'];

            $sector['recap']['allocation'] += $sector['budget_amount'] ?? 0;
            $sectorPhase = [];

            foreach ($sector['proposals'] as $proposal) {
                $counter++;
                $total_spm = 0;

                $sector['index']['MEMO'] += $proposal['proposal_memo_count'];
                $sector['index']['FPKK'] += $proposal['fpkk_count'];
                $sector['index']['PKS'] += $proposal['pks_count'];
                $sector['index']['BAST'] += $proposal['bast_count'];
                $sector['index']['SPM'] += $proposal['spm_count'];
                $sector['index']['pemantauan'] += (int)$proposal['program_monitoring_count'];
                $sector['index']['pemantauan_percentage'] += isset($proposal['program_monitoring']) ? $proposal['program_monitoring']['progress'] : 0;

                foreach ($proposal['spm'] as $spm) {
                    if (strtolower($spm['status']) == strtolower(ProposalStatus::DONE)) {
                        $sector['recap']['realization'] += $spm['payment_amount'] ?? 0;
                        $totalRecap['realization'] += $spm['payment_amount'] ?? 0;
                        $total_spm += $spm['payment_amount'];
                    }
                }

                foreach ($proposal['proposal_memo'] as $propMemo) {          
                    $sector['recap']['commitment'] += $propMemo['distribution_memo']['commitment'] ?? 0;
                    if (strtolower($propMemo['distribution_memo']['status']) == strtolower(ProposalStatus::DONE)) {
                        $totalRecap['commitment'] += $propMemo['distribution_memo']['commitment'] ?? 0;
                    }
                    array_push($sectorPhase, 
                    (object) [
                        'phase' => $propMemo['distribution_memo']['batch'],
                        'commitment' => $propMemo['distribution_memo']['commitment'],
                        'realization' => $total_spm,
                    ]);
                }
            }

            $sector['index']['pemantauan_percentage'] = $sector['index']['pemantauan_percentage'] / ($counter == 0 ? 1 : $counter);

            unset($sector['proposals'], $sector['description'], $sector['budget_amount'], $sector['year']);
            $sector['budget']['sectorBudget'] = $sectorPhase;
            array_push($sectorData['sectors'], $sector);
        }
        
        foreach ($sectorData['sectors'] as &$sector) {

            $sector['recap']['allocation_percentage'] = $sector['recap']['allocation'] * 100 / ($totalRecap['allocation'] != 0 ? $totalRecap['allocation'] : 1);
            $sector['recap']['commitment_percentage'] = $sector['recap']['commitment'] * 100 / ($totalRecap['commitment'] != 0 ? $totalRecap['commitment'] : 1);
            $sector['recap']['realization_percentage'] = $sector['recap']['realization'] * 100 / ($totalRecap['realization'] != 0 ? $totalRecap['realization'] : 1);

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
        $order = getValueOrDefault($request->order, ['desc', 'asc'], 'desc');
        $sort = getValueOrDefault($request->sort, self::ALLOW_TO_SORT_AND_SEARCH, 'id');

        $queryData = $this->sector
            ->has('proposals')
            ->with([
                    'proposals' => function ($query) {
                        $query->where('is_rejected', false);
                        $query->withCount([
                            'proposalMemo',
                            'pks',
                            'bast',
                            'spm',
                            'fpkk',
                            'programMonitoring',
                        ]);
                        $query->where('type', ProposalType::TJSL);
                    },
                    'proposals.programMonitoring' => function ($query) {
                        $query->select('*');
                    },
                    'proposals.fpkk', 
                    'proposals.pks', 
                    'proposals.bast', 
                    'proposals.spm', 
                    'proposals.proposalMemo.distributionMemo'
                ],
            )
            ->withCount([
                'proposals as assessment_count' => function ($query) {
                    $query->where('phase', ProposalPhaseType::ASSESSMENT)->where('is_rejected', false);
                },
                'proposals as fsa_count' => function ($query) {
                    $query->where('phase', ProposalPhaseType::FSA)->where('is_rejected', false);
                },
                'proposals as survey_count' => function ($query) {
                    $query->where('phase', ProposalPhaseType::SURVEY)->where('is_rejected', false);
                },
                'proposals as rejected' => function ($query) {
                    $query->where('is_rejected', true);
                }
            ])
            ->when($request->search, function($query, $search) {
                return $query->where('sectors.name', 'like', "%{$search}%");
            })
            ->when($request->year, function ($query, $year) {
                return $query->where('year', $year);
            })
            ->when($request->year && $request->batch && $request->sub_batch, function ($query) use ($batch, $subBatch) {
                if (strtolower($batch) == 'semester') {
                    if ($subBatch == 1) {
                        return $query->whereMonth('created_at', '>=', '1')->whereMonth('created_at', '<=', '6');
                    } else if ($subBatch == 2) {
                        return $query->whereMonth('created_at', '>=', '7')->whereMonth('created_at', '<=', '12');
                    }
                } else if (strtolower($batch) == 'triwulan') {
                    if ($subBatch == 1) 
                        return $query->whereMonth('created_at', '>=', '1')->whereMonth('created_at', '<=', '3');
                    else if ($subBatch == 2)
                        return $query->whereMonth('created_at', '>=', '4')->whereMonth('created_at', '<=', '6');
                    else if ($subBatch == 3)
                        return $query->whereMonth('created_at', '>=', '7')->whereMonth('created_at', '<=', '9');
                    else if ($subBatch == 4)
                        return $query->whereMonth('created_at', '>=', '10')->whereMonth('created_at', '<=', '12');
                    else 
                        return $query->whereMonth('created_at', '=', '13');
                }
            })
            ->orderBy($sort, $order)
            ->get()
            ->toArray();

        return $this->statistic($queryData);
    }
}