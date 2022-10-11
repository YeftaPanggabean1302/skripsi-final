<?php

namespace App\Domain\Report\Applications;

use App\Domain\MasterData\Models\Sector;
use App\Http\Requests\DataTableRequest;

class ReportSectorCrudApplication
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
     * @return array
     */
    public function getSectorWithProposal(DataTableRequest $request): array
    {
        $periode = getValueOrDefault($request->periode, [], 0);
        
        $queryData = $this->sector
            ->has('proposals')
            ->with('proposals.fpkk', 'proposals.pks', 'proposals.proposalMemo', 'proposals.bast', 'proposals.spm', 'proposals.proposalMemo.distributionMemo')
            ->when($request->search, function($query, $search) {
                return $query
                    ->where('sectors.name', 'like', "%{$search}%");
            })
            ->when($request->year, function ($query, $year) {
                return $query->whereHas('proposals', function ($query) use ($year) {
                    $query->whereHas('proposalMemo', function ($query) use ($year) {
                        $query->whereHas('distributionMemo', function ($query) use ($year) {
                            return $query->where('year', $year);
                        });
                    });
                });
            })
            ->when($request->year && $request->periode, function ($query) use ($request, $periode) {
                return $query->whereHas('proposals', function ($query) use ($request, $periode) {
                    $query->whereHas('proposalMemo', function ($query) use ($request, $periode) {
                        $query->whereHas('distributionMemo', function ($query) use ($request, $periode) {
                            $query->when($request->periode, function ($query) use ($periode) {
                                if ($periode == 1) 
                                    return $query->whereMonth('created_at', '>=', '1')->whereMonth('created_at', '<=', '3');
                                else if ($periode == 2)
                                    return $query->whereMonth('created_at', '>=', '4')->whereMonth('created_at', '<=', '6');
                                else if ($periode == 3)
                                    return $query->whereMonth('created_at', '>=', '7')->whereMonth('created_at', '<=', '9');
                                else if ($periode == 4)
                                    return $query->whereMonth('created_at', '>=', '10')->whereMonth('created_at', '<=', '12');
                                else 
                                    return $query->whereMonth('created_at', '=', '13');
                            });
                        });
                    });
                });
            })
            ->get()
            ->toArray();

        return $queryData;
    }
}