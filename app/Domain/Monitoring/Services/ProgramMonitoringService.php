<?php

namespace App\Domain\Monitoring\Services;

use App\Domain\Monitoring\Models\ProgramMonitoring;
use App\Shareds\BaseService;
use Illuminate\Support\Facades\DB;

class ProgramMonitoringService extends BaseService
{
    /**
     * Daftarkan relasi dari entity yang ingin digunakan
     *
     * @var array
     */
    protected $with = [
        'proposal',
        'attachments',
        'activities',
    ];

    public function __construct(
        private readonly ProgramMonitoring $programMonitoring
    ) {
        parent::__construct($programMonitoring);
    }

    /**
     * Action create data with Attachment
     *
     * @param array $attributes
     * @param array $attributeAttachments
     * @return ProgramMonitoring
     * @throws \Throwable
     */
    public function createWithAttachments(array $attributes, array $attributeAttachments): ProgramMonitoring
    {
        return DB::transaction(function () use ($attributes, $attributeAttachments) {
            return tap($this->programMonitoring->newModelInstance($attributes), function ($instance) use ($attributeAttachments) {
                $instance->save();
                $instance->attachments()->create($attributeAttachments);
            });
        });
    }

    /**
     * Action update data with attachment by ID
     *
     * @param ProgramMonitoring $programMonitoring
     * @param array $attributes
     * @param array $attributeAttachments
     * @return void
     * @throws \Throwable
     */
    public function updateWithAttachments(ProgramMonitoring $programMonitoring, array $attributes, array $attributeAttachments): void
    {
        DB::transaction(function () use ($programMonitoring, $attributes, $attributeAttachments) {
            $programMonitoring->update($attributes);
            if (!empty($attributeAttachments['upload_file'])) {
                $programMonitoring->attachments()->create($attributeAttachments);
            }
        });
    }
}
