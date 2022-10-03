<?php

namespace App\Observers\Monitoring;

use App\Domain\Monitoring\Models\ProgramMonitoring;
use Illuminate\Support\Facades\Auth;

class ProgramMonitoringObserver
{
    /**
     * Handle the eloquent "creating" event.
     *
     * @param ProgramMonitoring $programMonitoring
     * @return void
     */
    public function creating(ProgramMonitoring $programMonitoring): void
    {
        $programMonitoring->created_by = Auth::id();
        $programMonitoring->updated_by = Auth::id();
    }

    /**
     * Handle the eloquent "updating" event.
     *
     * @param ProgramMonitoring $programMonitoring
     * @return void
     */
    public function updating(ProgramMonitoring $programMonitoring): void
    {
        $programMonitoring->updated_by = Auth::id();
    }

    /**
     * Handle the eloquent "deleting" event.
     *
     * @param ProgramMonitoring $programMonitoring
     * @return void
     */
    public function deleting(ProgramMonitoring $programMonitoring): void
    {
        $programMonitoring->deleted_by = Auth::id();
    }
}
