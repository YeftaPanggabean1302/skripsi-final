<?php

namespace App\Domain\Notification\Applications;

use App\Domain\Notification\Models\NotificationSetting;
use App\Domain\Notification\Services\NotificationSettingService;
use App\Domain\Whatsapp\Models\WhatsappTemplate;
use Illuminate\Database\Eloquent\Collection;

class NotificationSettingCrudApplication
{
    public function __construct(
        private readonly NotificationSettingService $notificationSettingService,
    ) {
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

    /**
     * Get all data whatsapp templates
     *
     * @return Collection
     */
    public function getWhatsappTemplateOptions(): Collection
    {
        return WhatsappTemplate::get(['id', 'namespace', 'name']);
    }
}
