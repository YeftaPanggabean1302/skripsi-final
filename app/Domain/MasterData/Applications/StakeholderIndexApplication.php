<?php

namespace App\Domain\MasterData\Applications;

use App\Domain\MasterData\Models\Stakeholder;
use App\Http\Requests\DataTableRequest;
use App\Shareds\Paginator;

class StakeholderIndexApplication
{
    const ALLOW_TO_SORT_AND_SEARCH = [
        'name',
        'proposer',
        'department',
        'directorate',
        'scr_division',
    ];

    public function __construct(private readonly Stakeholder $stakeholder)
    {
    }

    /**
     * Menampilkan data semua lokasi berdasarkan request sort dan search
     *
     * @param DataTableRequest $request
     * @return Paginator
     */
    public function fetch(DataTableRequest $request): Paginator
    {
        $order = getValueOrDefault($request->order, ['desc', 'asc'], 'desc');
        $sort = getValueOrDefault($request->sort, self::ALLOW_TO_SORT_AND_SEARCH, 'id');
        $concat = resolveConcat(self::ALLOW_TO_SORT_AND_SEARCH);

        $queryData = $this->stakeholder
            ->when($request->search, fn($query, $search) => $query->whereRaw("{$concat} like '%{$search}%'"))
            ->orderBy($sort, $order);

        return Paginator::paginate($queryData, $request->page, $request->per_page);
    }
}
