<?php

namespace App\Domain\Notification\Applications;

use App\Domain\Notification\Models\Reminder;
use App\Domain\Notification\Services\ReminderService;

class ReminderCrudApplication
{
    public function __construct(private readonly ReminderService $reminderService)
    {
    }

    /**
     * Application find data by ID
     *
     * @param int $id
     * @return Reminder
     */
    public function findById(int $id): Reminder
    {
        return $this->reminderService->findById($id);
    }

    /**
     * Application create data
     *
     * @param array $attributes
     * @return Reminder
     */
    public function create(array $attributes): Reminder
    {
        return $this->reminderService->create($attributes);
    }

    /**
     * Application update data
     *
     * @param int $id
     * @param array $attributes
     * @return void
     * @throws \Throwable
     */
    public function update(int $id, array $attributes): void
    {
        $data = $this->findById($id);
        $this->reminderService->update($data, $attributes);
    }
}
