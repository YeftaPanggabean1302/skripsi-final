<?php

namespace App\Domain\Notification\Applications;

use App\Domain\Notification\Models\NotificationSetting;
use App\Http\Requests\DataTableRequest;
use App\Shareds\Paginator;

class NotificationSettingIndexApplication
{
    const ALLOW_TO_SORT_AND_SEARCH = [
        'notification_settings.module',
        'notification_settings.trigger',
        'users.name',
        'notification_settings.is_whatsapp',
        'notification_settings.is_email',
        'notification_settings.is_active',
    ];

    public function __construct(private readonly NotificationSetting $notificationSetting)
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
        $concat = resolveConcat(self::ALLOW_TO_SORT_AND_SEARCH);

        $queryData = $this->notificationSetting
            ->select([
                'notification_settings.id',
                'notification_settings.module',
                'notification_settings.trigger',
                'users.name as to',
                'notification_settings.is_whatsapp',
                'notification_settings.is_email',
                'notification_settings.is_active',
            ])
            ->leftJoin('users', 'notification_settings.to_id', '=', 'users.id')
            ->when($request->search, fn($query, $search) => $query->whereRaw("{$concat} like '%{$search}%'"))
            ->orderBy($sort, $order);

        return Paginator::paginate($queryData, $request->page, $request->per_page);
    }
}
