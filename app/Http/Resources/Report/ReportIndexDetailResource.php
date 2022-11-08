<?php

namespace App\Http\Resources\Report;

use Illuminate\Http\Resources\Json\JsonResource;

class ReportIndexDetailResource extends JsonResource
{

    public function calculate() {
        $this->bast = 0;
        $this->fpkk = 0;
        $this->pks = 0;
        $this->spm = 0;
        $this->proposalMemo = 0;
        $this->pemantauan = 0;
        $this->pemantauan_percentage = 0;

        $counter = 0;

        foreach ($this->proposals as $proposal) {
            $counter++;
            $this->proposalMemo += $proposal->proposal_memo_count;
            $this->fpkk += $proposal->fpkk_count;
            $this->pks += $proposal->pks_count;
            $this->bast += $proposal->bast_count;
            $this->spm += $proposal->spm_count;
            $this->pemantauan += (int)$proposal->program_monitoring_count;
            $this->pemantauan_percentage += $proposal->programMonitoring?->progress;
        }

        $this->pemantauan_percentage = $this->pemantauan_percentage / ($counter == 0 ? 1 : $counter);
    }

    /**
     * Transform the resource into an array.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return array|\Illuminate\Contracts\Support\Arrayable|\JsonSerializable
     */
    public function toArray($request)
    {
        $this->calculate();
        return [
            'id' => $this->id,
            'name' => $this->name,
            'ASSESSMENT' => $this->assessment_count,
            'BAST' => $this->bast,
            'FPKK' => $this->fpkk,
            'FSA' => $this->fsa_count,
            'reject' => $this->rejected,
            'MEMO' => $this->proposalMemo,
            'PKS' => $this->pks,
            'SPM' => $this->spm,
            'SURVEY' => $this->survey_count,
            'pemantauan' => $this->pemantauan,
            'pemantauan_percentage' => $this->pemantauan_percentage,
        ];
    }
}
