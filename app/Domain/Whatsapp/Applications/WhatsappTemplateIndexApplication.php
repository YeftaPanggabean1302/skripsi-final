<?php

namespace App\Domain\Whatsapp\Applications;

use App\Domain\Whatsapp\Models\WhatsappTemplate;
use App\Http\Requests\DataTableRequest;
use App\Shareds\Paginator;

class WhatsappTemplateIndexApplication
{
    public const ALLOW_TO_SORT_AND_SEARCH = [
        'namespace',
        'name',
    ];

    public function __construct(private readonly WhatsappTemplate $whatsappTemplate)
    {
    }

    /**
     * Menampilkan data semua berdasarkan request sort dan search
     *
     * Protection search in query raw & with left join
     * ref: https://www.stackhawk.com/blog/sql-injection-prevention-laravel/
     * ref: https://youtu.be/lRi1-RYnQ7A?t=277
     *
     * @param DataTableRequest $request
     * @return Paginator
     */
    public function fetch(DataTableRequest $request): Paginator
    {
        $order = getValueOrDefault($request->order, ['desc', 'asc'], 'desc');
        $sort = getValueOrDefault($request->sort, self::ALLOW_TO_SORT_AND_SEARCH, 'id');
        $queryData = $this->whatsappTemplate
            ->when($request->search, function ($query) use ($request) {
                return $query->where('namespace', 'like', "%{$request->search}%")
                    ->orWhere('name', 'like', "%{$request->search}%");
            })
            ->when($request->has('status'), function ($query) use ($request) {
                return $query->where('is_active', $request->status);
            })
            ->orderBy($sort, $order);

        return Paginator::paginate($queryData, $request->page, $request->per_page);
    }
}
