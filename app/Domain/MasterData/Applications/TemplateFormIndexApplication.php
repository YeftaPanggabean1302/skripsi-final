<?php

namespace App\Domain\MasterData\Applications;

use App\Domain\MasterData\Models\TemplateForm;
use App\Http\Requests\DataTableRequest;
use App\Shareds\Paginator;

class TemplateFormIndexApplication
{
    const ALLOW_TO_SORT_AND_SEARCH = [
        'name',
        'is_active',
    ];

    public function __construct(public TemplateForm $templateForm)
    {
    }

    /**
     * Menampilkan data semua berdasarkan request sort dan search
     *
     * Protection search in query raw
     * ref: https://www.stackhawk.com/blog/sql-injection-prevention-laravel/
     *
     * @param DataTableRequest $request
     * @return Paginator
     */
    public function fetch(DataTableRequest $request): Paginator
    {
        $order = getValueOrDefault($request->order, ['desc', 'asc'], 'desc');
        $sort = getValueOrDefault($request->sort, self::ALLOW_TO_SORT_AND_SEARCH, 'updated_at');
        $concat = resolveConcat(self::ALLOW_TO_SORT_AND_SEARCH);
        $is_active = $request->is_active;

        $queryData = $this->templateForm
            ->with('attachments')
            ->when($request->search, fn($query, $search) => $query->whereRaw("{$concat} like '%{$search}%'"))
            ->when($is_active, function ($query) use ($is_active) {
                return $query->where('is_active', $is_active);
            })
            ->orderBy($sort, $order);

        return Paginator::paginate($queryData, $request->page, $request->per_page);
    }
}
