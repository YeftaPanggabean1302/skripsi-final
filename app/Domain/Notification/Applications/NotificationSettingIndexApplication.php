<?php

namespace App\Domain\Notification\Applications;

use App\Domain\Notification\Models\NotificationSetting;
use App\Http\Requests\DataTableRequest;
use App\Shareds\Paginator;

class NotificationSettingIndexApplication
{
    public const ALLOW_TO_SORT_AND_SEARCH = [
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
            ->when($request->search, function ($query, $search) {
                return $query->where(function ($query) use ($search) {
                    $query
                        ->where('notification_settings.module', 'like', "%{$search}%")
                        ->orWhere('notification_settings.trigger', 'like', "%{$search}%")
                        ->orWhere('users.name', 'like', "%{$search}%");
                });
            })
            ->when($request->filter, function ($query, $filter) {
                return $query
                    ->when($filter === 'Whatsapp', fn ($query) => $query->where('notification_settings.is_whatsapp', true))
                    ->when($filter === 'Email', fn ($query) => $query->where('notification_settings.is_email', true))
                    ->when(!in_array($filter, ['Whatsapp', 'Email']), fn ($query) => $query->where('notification_settings.trigger', $filter));
            })
            ->orderBy($sort, $order);

        return Paginator::paginate($queryData, $request->page, $request->per_page);
    }
}
