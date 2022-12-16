<?php

namespace App\Http\Resources\Report;

use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Str;

class ReportStakeholderDetailResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return array|\Illuminate\Contracts\Support\Arrayable|\JsonSerializable
     */
    public function toArray($request)
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            "proposed_budget" => $this->proposed_budget,
            "proposal_status" => $this->getLatestProposalStatus(),
            "is_rejected" => $this->is_rejected,
            "stakeholder_name" => $this->stakeholder_name,
            "stakeholder_proposer" => $this->stakeholder_proposer,
            "stakeholder_department" => $this->stakeholder_department,
            "budget" => $this->budget,
            "phase" => $this->batch ?? '-',
        ];
    }

    /**
     * Get latest proposal status based on the status of each phase.
     *
     * @return string
     */
    private function getLatestProposalStatus(): string
    {
        // Phases order: proposal -> fsa -> survey -> assessment -> memo -> fpkk -> bast -> pks -> spm.
        $phasesOrder = ['proposal', 'fsa', 'survey', 'assessment', 'memo', 'fpkk', 'bast', 'pks', 'spm'];
        $latestStatus = '';

        collect($this->resource)
            // Sort the `{phase}_status` by the phases order.
            ->sortKeysUsing(function ($a, $b) use ($phasesOrder) {
                $a = Str::before($a, '_status');
                $b = Str::before($b, '_status');

                if (in_array($a, $phasesOrder) && in_array($b, $phasesOrder)) {
                    return array_search($a, $phasesOrder) <=> array_search($b, $phasesOrder);
                }
                return 0;
            })
            // Check the `{phase}_status`. If exists, override the `$latestStatus` value.
            ->each(function ($value, $attribute) use ($phasesOrder, &$latestStatus) {
                $phase = Str::before($attribute, '_status');

                if (in_array($phase, $phasesOrder) && $value) {
                    if ($phase === 'proposal') {
                        $latestStatus = 'Proses ' . $value;
                    } elseif ($phase === 'pks') {
                        $latestStatus = $value;
                    } else {
                        $latestStatus = $value . ' ' . Str::upper($phase);
                    }
                    $latestStatus = Str::upper($latestStatus);
                }
            });

        return $latestStatus;
    }
}
