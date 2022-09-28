<?php

namespace App\Domain\Monitoring\Applications;

use App\Domain\Monitoring\Models\ProgramMonitoring;
use App\Domain\Monitoring\Services\ProgramMonitoringService;
use Illuminate\Database\Eloquent\Model;

class ProgramMonitoringCrudApplication
{
    public function __construct(
        private readonly ProgramMonitoringService $programMonitoringService,
    )
    {
    }

    /**
     * Get single data by ID
     *
     * @param int $id
     * @return Model|ProgramMonitoring
     */
    public function find(int $id): Model|ProgramMonitoring
    {
        return $this->programMonitoringService->findById($id);
    }

    /**
     * Send create data with attachment
     *
     * @param array $attributes
     * @return ProgramMonitoring
     * @throws \Throwable
     */
    public function create(array $attributes): ProgramMonitoring
    {
        $attributes = collect($attributes);

        return $this->programMonitoringService->createWithAttachments(
            $attributes->except('upload_file')->toArray(),
            $attributes->only('upload_file')->toArray()
        );
    }

    /**
     * Send update data with attachment
     *
     * @param ProgramMonitoring $programMonitoring
     * @param array $attributes
     * @return void
     * @throws \Throwable
     */
    public function update(ProgramMonitoring $programMonitoring, array $attributes): void
    {
        $attributes = collect($attributes);

        $this->programMonitoringService->updateWithAttachments(
            $programMonitoring,
            $attributes->except('upload_file')->toArray(),
            $attributes->only('upload_file')->toArray()
        );
    }

    /**
     * Action delete data by ID
     *
     * @param int $id
     * @return void
     * @throws \Throwable
     */
    public function delete(int $id): void
    {
        $this->programMonitoringService->delete($id);
    }
}
