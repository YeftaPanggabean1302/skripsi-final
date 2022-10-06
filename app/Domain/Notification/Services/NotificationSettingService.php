<?php

namespace App\Domain\Notification\Services;

use App\Domain\Notification\Models\NotificationSetting;

class NotificationSettingService
{
    public function __construct(private readonly NotificationSetting $notificationSetting)
    {
    }

    /**
     * Service action create
     *
     * @param array $attributes
     * @return NotificationSetting
     */
    public function create(array $attributes): NotificationSetting
    {
        return tap($this->notificationSetting->newModelInstance($attributes), function ($instance) {
            $instance->save();
        });
    }

    /**
     * Service get single data by ID
     *
     * @param int $id
     * @return NotificationSetting
     */
    public function findById(int $id): NotificationSetting
    {
        return $this->notificationSetting->findOrFail($id);
    }

    /**
     * Service action update
     *
     * @param NotificationSetting $notificationSetting
     * @param array $attributes
     * @return void
     */
    public function update(NotificationSetting $notificationSetting, array $attributes): void
    {
        $notificationSetting->update($attributes);
    }
}
