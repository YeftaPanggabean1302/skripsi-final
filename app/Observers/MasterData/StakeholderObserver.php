<?php

namespace App\Observers\MasterData;

use App\Domain\MasterData\Models\Stakeholder;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Str;

class StakeholderObserver
{
    /**
     * Handle the eloquent "creating" event.
     *
     * @param Stakeholder $stakeholder
     * @return void
     */
    public function creating(Stakeholder $stakeholder): void
    {
        $stakeholder->sherma_stakeholder_id = Str::uuid()->toString();
        $stakeholder->created_by = Auth::id();
        $stakeholder->updated_by = Auth::id();
    }

    /**
     * Handle the eloquent "updating" event.
     *
     * @param Stakeholder $stakeholder
     * @return void
     */
    public function updating(Stakeholder $stakeholder): void
    {
        $stakeholder->updated_by = Auth::id();
    }

    /**
     * Handle the eloquent "deleting" event.
     *
     * @param Stakeholder $stakeholder
     * @return void
     */
    public function deleting(Stakeholder $stakeholder): void
    {
        $stakeholder->deleted_by = Auth::id();
    }
}
