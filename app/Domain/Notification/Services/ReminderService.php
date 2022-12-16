<?php

namespace App\Domain\Notification\Services;

use App\Domain\Notification\Models\Reminder;

class ReminderService
{
    public function __construct(private readonly Reminder $reminder)
    {
    }

    /**
     * Service find data by ID
     *
     * @param int $id
     * @return Reminder
     */
    public function findById(int $id): Reminder
    {
        return $this->reminder->findOrFail($id);
    }

    /**
     * Service create data with attributes
     *
     * @param array $attributes
     * @return Reminder
     */
    public function create(array $attributes): Reminder
    {
        return tap($this->reminder->newModelInstance($attributes), function ($instance) {
            $instance->save();
        });
    }

    /**
     * Service update data with attributes
     *
     * @param Reminder $reminder
     * @param array $attributes
     * @return void
     * @throws \Throwable
     */
    public function update(Reminder $reminder, array $attributes): void
    {
        $reminder->updateOrFail($attributes);
    }

    /**
     * Service get all data
     *
     * @param array $columns
     * @return \Illuminate\Database\Eloquent\Collection|static[]
     */
    public function findAll(array $columns = ['*']): \Illuminate\Database\Eloquent\Collection
    {
        return $this->reminder->get($columns);
    }
}
