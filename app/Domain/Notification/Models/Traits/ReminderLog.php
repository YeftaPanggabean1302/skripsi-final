<?php

namespace App\Domain\Notification\Models\Traits;

use App\Domain\Notification\Models\ReminderLog as ReminderLogModel;

trait ReminderLog
{
    /**
     * Relasi one-to-many ke tabel reminderLogs, dengan ordering DESC
     *
     * @return \Illuminate\Database\Eloquent\Relations\MorphMany
     */
    public function reminderLogs(): \Illuminate\Database\Eloquent\Relations\MorphMany
    {
        return $this->morphMany(ReminderLogModel::class, 'reminderLogable', 'module_type', 'module_id')->orderByDesc('id');
    }
}
