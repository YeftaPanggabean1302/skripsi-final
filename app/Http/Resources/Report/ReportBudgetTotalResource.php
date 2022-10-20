<?php

namespace App\Http\Resources\Report;

use Illuminate\Http\Resources\Json\ResourceCollection;

class ReportBudgetTotalResource extends ResourceCollection
{
    public function toArray($request)
    {
        $TOTAL_BUDGET = [
            'name' => '',
            'commitment' => 0,
            'commitment_percentage' => 0,
            'realization' => 0,
            'realization_percentage' => 0,
        ];
    
        $totalPhase = [
            $TOTAL_BUDGET,
            $TOTAL_BUDGET,
            $TOTAL_BUDGET,
            'commitment_total' => 0,
            'realization_total' => 0
        ];
        
        $totalPhase[0]['name'] = 'Tahap 1';
        $totalPhase[1]['name'] = 'Tahap 2';
        $totalPhase[2]['name'] = 'Tahap 3';
    
        foreach ($this as $sector) {
            for ($i = 1; $i <= 3; $i++) {
                $totalPhase[$i-1]['realization'] += (int)$sector->sectorBudget["batch_{$i}"]['realization'] ?? 0;
                $totalPhase[$i-1]['commitment'] += (int)$sector->sectorBudget["batch_{$i}"]['commitment'] ?? 0;
    
                $totalPhase['realization_total'] += (int)$sector->sectorBudget["batch_{$i}"]['realization'] ?? 0;
                $totalPhase['commitment_total'] += (int)$sector->sectorBudget["batch_{$i}"]['commitment'] ?? 0;
            }
        }

        $commitmentTotal = $totalPhase['commitment_total'];
        $realizationTotal = $totalPhase['realization_total'];
        unset($totalPhase['commitment_total'], $totalPhase['realization_total']);

        return [
            'total_per_sector' => $totalPhase,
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
