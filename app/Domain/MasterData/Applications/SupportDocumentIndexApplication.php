<?php

namespace App\Domain\MasterData\Applications;

use App\Http\Requests\DataTableRequest;
use App\Shareds\Paginator;
use App\Domain\MasterData\Models\SupportDocument;

class SupportDocumentIndexApplication
{
    const ALLOW_TO_SORT_AND_SEARCH = [
        'name',
        'module',
    ];

    public function __construct(public SupportDocument $supportDocument)
    {
    }

    /**
     * Menampilkan data semua dokumen pendukung berdasarkan request sort dan search
     *
     * @param DataTableRequest $request
     * @return Paginator
     */
    public function fetch(DataTableRequest $request): Paginator
    {
        $order = getValueOrDefault($request->order, ['desc', 'asc'], 'desc');
        $sort = getValueOrDefault($request->sort, self::ALLOW_TO_SORT_AND_SEARCH, 'id');
        $concat = resolveConcat(self::ALLOW_TO_SORT_AND_SEARCH);
        
        $queryData = $this->supportDocument
            ->when($request->search, fn($query, $search) => $query->whereRaw("{$concat} like '%{$search}%'"))
            ->when($request->module, fn($query, $module) => $query->where("module", 'like', "%{$module}%"))
            ->orderBy($sort, $order);

        return Paginator::paginate($queryData, $request->page, $request->per_page);
    }
}
