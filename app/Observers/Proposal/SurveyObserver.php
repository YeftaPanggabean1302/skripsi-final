<?php

namespace App\Observers\Proposal;

use App\Domain\Proposal\Models\Survey;
use Illuminate\Support\Facades\Auth;

class SurveyObserver
{
    /**
     * Handle the eloquent "creating" event.
     *
     * @param Survey $survey
     * @return void
     */
    public function creating(Survey $survey): void
    {
        $survey->created_by = Auth::id();
        $survey->updated_by = Auth::id();
    }

    /**
     * Handle the eloquent "updating" event.
     *
     * @param Survey $survey
     * @return void
     */
    public function updating(Survey $survey): void
    {
        $survey->updated_by = Auth::id();
    }

    /**
     * Handle the eloquent "deleting" event.
     *
     * @param Survey $survey
     * @return void
     */
    public function deleting(Survey $survey): void
    {
        $survey->deleted_by = Auth::id();
    }
}
