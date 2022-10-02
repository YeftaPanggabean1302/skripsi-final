<?php

namespace App\Domain\Notification\Applications;

use App\Domain\Notification\Models\Reminder;
use App\Http\Requests\DataTableRequest;
use App\Shareds\Paginator;

class ReminderIndexApplication
{
    const ALLOW_TO_SORT_AND_SEARCH = [
        'name',
        'duration_day',
        'remind_day',
        'every',
        'is_repeat',
        'is_active',
    ];

    public function __construct(private readonly Reminder $reminder)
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

        $queryData = $this->reminder
            ->select([
                'id',
                'name',
                'duration_day',
                'remind_day',
                'every',
                'is_repeat',
                'is_active',
            ])
            ->when($request->search, function ($query, $search) {
                return $query
                    ->where('name', 'like', "%{$search}%")
                    ->where('duration_day', 'like', "%{$search}%")
                    ->where('remind_day', 'like', "%{$search}%")
                    ->where('every', 'like', "%{$search}%");
            })
            ->orderBy($sort, $order);

        return Paginator::paginate($queryData, $request->page, $request->per_page);
    }
}
