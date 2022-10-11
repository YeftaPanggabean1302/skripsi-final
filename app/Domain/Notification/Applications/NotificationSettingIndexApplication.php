<?php

namespace App\Domain\Notification\Applications;

use App\Domain\Notification\Models\NotificationSetting;
use App\Http\Requests\DataTableRequest;
use App\Shareds\Paginator;

class NotificationSettingIndexApplication
{
    const ALLOW_TO_SORT_AND_SEARCH = [
        'notification_settings.module',
        'notification_settings.sub_module',
        'notification_settings.trigger_status',
        'notification_settings.subject',
        'notification_settings.is_whatsapp',
        'notification_settings.is_active',
        'reminders.name',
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
                'notification_settings.sub_module',
                'notification_settings.trigger_status',
                'notification_settings.subject',
                'notification_settings.is_whatsapp',
                'notification_settings.is_active',
                'reminders.name as reminder_name',
            ])
            ->leftJoin('reminders', 'notification_settings.reminder_id', '=', 'reminders.id')
            ->when($request->search, fn($query, $search) => $query->whereRaw("{$concat} like '%{$search}%'"))
            ->orderBy($sort, $order);

        return Paginator::paginate($queryData, $request->page, $request->per_page);
    }
}
