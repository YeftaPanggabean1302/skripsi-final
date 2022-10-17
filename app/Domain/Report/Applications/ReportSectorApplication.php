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

    /**
     * Get All Sector with proposals
     * 
     * @param DataTableRequest $request
     * @return Paginator
     */
    public function getSectorWithProposal(DataTableRequest $request): Paginator
    {
        $batch = getValueOrDefault($request->batch, [], 0);
        $subBatch = getValueOrDefault($request->sub_batch, [], 0);
        
        $queryData = $this->sector
            ->has('proposals')
            ->with('proposals.fpkk', 'proposals.pks', 'proposals.bast', 'proposals.spm', 'proposals.proposalMemo.distributionMemo')
            ->when($request->search, function($query, $search) {
                return $query
                    ->where('sectors.name', 'like', "%{$search}%");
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

        return Paginator::paginateArray($queryData, count($queryData), count($queryData));;
    }
}