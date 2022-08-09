<?php

namespace App\Domain\MasterData\Applications;

use App\Domain\MasterData\Models\TemplateForm;
use App\Http\Requests\DataTableRequest;
use App\Http\Resources\MasterData\TemplateForm\IndexCollection;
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
     * @return array|\Illuminate\Contracts\Support\Arrayable|\JsonSerializable
     */
    public function fetch(DataTableRequest $request): array|\Illuminate\Contracts\Support\Arrayable|\JsonSerializable
    {
        $order = getValueOrDefault($request->order, ['desc', 'asc'], 'desc');
        $sort = getValueOrDefault($request->sort, self::ALLOW_TO_SORT_AND_SEARCH, 'id');

        $queryData = $this->templateForm
            ->with('attachment')
            ->when($request->search, function ($query, $search) {
                $splitJoin = implode("], ' ', [", self::ALLOW_TO_SORT_AND_SEARCH);
                $concat = "concat([" . $splitJoin . "], ' ')";
                return $query->whereRaw("{$concat} like '%{$search}%'");
            })
            ->orderBy($sort, $order);

        $data = Paginator::paginate($queryData, $request->page, $request->per_page);

        return (new IndexCollection($data->items))->additional(['meta' => $data->meta]);
    }
}
