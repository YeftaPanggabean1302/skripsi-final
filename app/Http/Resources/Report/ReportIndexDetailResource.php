<?php

namespace App\Http\Resources\Report;

use App\Shareds\Paginator;
use Illuminate\Http\Resources\Json\JsonResource;

class ReportIndexDetailResource extends JsonResource
{
    const STATUS_SECTOR = [
        'FSA' => 0, 
        'SURVEY' => 0,
        'ASSESSMENT' => 0,
        'MEMO' => 0,
        'FPKK' => 0,
        'PKS' => 0,
        'BAST' => 0,
        'SPM' => 0
    ];

    /**
     * Transform the resource into an array.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return array|\Illuminate\Contracts\Support\Arrayable|\JsonSerializable
     */
    public function toArray($request)
    {
        return [
            'id' => $this['id'],
            'name' => $this['name'],
            'ASSESSMENT' => $this['ASSESSMENT'],
            'BAST' => $this['BAST'],
            'FPKK' => $this['FPKK'],
            'FSA' => $this['FSA'],
            'MEMO' => $this['MEMO'],
            'PKS' => $this['PKS'],
            'SPM' => $this['SPM'],
            'SURVEY' => $this['SURVEY'],
        ];
    }

    /**
     * Menghitung semua data berdasarkan sector
     *
     * @param Paginator $data
     * @return array
     */
    public function statistic(Paginator $data): array
    {
        $sectorData = [];

        foreach ($data->items as $sector) {

            $sector = is_array($sector) ? $sector : $sector->toArray();
            $sector = array_merge($sector, self::STATUS_SECTOR);

            foreach ($sector['proposals'] as $proposal) {
                if ($proposal['phase'] != 'DONE')
                    $sector[$proposal['phase']]++;

                $sector['MEMO'] += count($proposal['proposal_memo']);

                $sector['FPKK'] += $proposal['fpkk'] ? 1 : 0;

                $sector['PKS'] += count($proposal['pks']);

                $sector['BAST'] += $proposal['bast'] ? count($proposal['bast']) : 0;
            
                $sector['SPM'] += $proposal['spm'] ? 1 : 0;
            }

            unset($sector['proposals'], $sector['description'], $sector['budget_amount'], $sector['year']);
            array_push($sectorData, $sector);
        }
    }
}
