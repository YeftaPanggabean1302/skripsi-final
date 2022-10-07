<?php

namespace App\Domain\Notification\Applications;

use App\Domain\Notification\Models\NotificationSetting;
use App\Domain\Notification\Models\Reminder;
use App\Domain\Notification\Services\NotificationSettingService;
use App\Domain\Notification\Services\ReminderService;

class NotificationSettingCrudApplication
{
    public function __construct(
        private readonly NotificationSettingService $notificationSettingService,
        private readonly ReminderService $reminderService,
    )
    {
    }

    /**
     * Get reminders by name and ID
     *
     * @return \Illuminate\Database\Eloquent\Collection|static[]
     */
    public function getRemindersName(): \Illuminate\Database\Eloquent\Collection
    {
        return $this->reminderService->findAll(['id', 'name']);
    }

    /**
     * Layer create action
     *
     * @param array $attributes
     * @return NotificationSetting
     */
    public function create(array $attributes): NotificationSetting
    {
        return $this->notificationSettingService->create($attributes);
    }

    /**
     * Layer get single data by ID
     *
     * @param int $id
     * @return NotificationSetting
     */
    public function findById(int $id): NotificationSetting
    {
        return $this->notificationSettingService->findById($id);
    }

    /**
     * Layer update action
     *
     * @param int $id
     * @param array $attributes
     * @return void
     */
    public function update(int $id, array $attributes): void
    {
        $data = $this->findById($id);
        $this->notificationSettingService->update($data, $attributes);
    }
}
