<?php

namespace App\Observers\Proposal;

use App\Domain\Proposal\Models\Assessment;
use Illuminate\Support\Facades\Auth;

class AssessmentObserver
{
    /**
     * Handle the eloquent "creating" event.
     *
     * @param Assessment $assessment
     * @return void
     */
    public function creating(Assessment $assessment): void
    {
        $assessment->created_by = Auth::id();
        $assessment->updated_by = Auth::id();
    }

    /**
     * Handle the eloquent "updating" event.
     *
     * @param Assessment $assessment
     * @return void
     */
    public function updating(Assessment $assessment): void
    {
        $assessment->updated_by = Auth::id();
    }

    /**
     * Handle the eloquent "deleting" event.
     *
     * @param Assessment $assessment
     * @return void
     */
    public function deleting(Assessment $assessment): void
    {
        $assessment->deleted_by = Auth::id();
    }
}
