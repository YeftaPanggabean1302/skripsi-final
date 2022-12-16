<?php

namespace App\Http\Resources\Report;

use Illuminate\Http\Resources\Json\ResourceCollection;

class ReportBudgetTotalResource extends ResourceCollection
{
    public function toArray($request)
    {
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
    
        foreach ($this as $sector) {
            foreach ($sector->sectorBudget as $phase) {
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

        $commitmentTotal = $totalPhase['commitment_total'];
        $realizationTotal = $totalPhase['realization_total'];
        unset($totalPhase['commitment_total'], $totalPhase['realization_total']);

        return [
            'total_per_sector' => $totalPhase['total_per_sector'],
            'commitment_total' => $commitmentTotal,
            'realization_total' => $realizationTotal,
            'commitment_total_percentage' => $commitmentTotal > 0 ? 100 : 0,
            'realization_total_percentage' => $realizationTotal > 0 ? 100 : 0,
        ];
    }
    
    /**
     * The "data" wrapper that should be applied.
     *
     * @var string|null
     */
    public static $wrap = null;

}
