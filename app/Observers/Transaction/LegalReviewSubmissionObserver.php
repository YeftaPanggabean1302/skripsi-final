<?php

namespace App\Observers\Transaction;

use App\Domain\Transaction\Models\LegalReviewSubmission;
use Illuminate\Support\Facades\Auth;

class LegalReviewSubmissionObserver
{
    /**
     * Handle the eloquent "creating" event.
     *
     * @param LegalReviewSubmission $legalReviewSubmission
     * @return void
     */
    public function creating(LegalReviewSubmission $legalReviewSubmission): void
    {
        $legalReviewSubmission->created_by = Auth::id();
        $legalReviewSubmission->updated_by = Auth::id();
    }

    /**
     * Handle the eloquent "updating" event.
     *
     * @param LegalReviewSubmission $legalReviewSubmission
     * @return void
     */
    public function updating(LegalReviewSubmission $legalReviewSubmission): void
    {
        $legalReviewSubmission->updated_by = Auth::id();
    }

    /**
     * Handle the eloquent "deleting" event.
     *
     * @param LegalReviewSubmission $legalReviewSubmission
     * @return void
     */
    public function deleting(LegalReviewSubmission $legalReviewSubmission): void
    {
        $legalReviewSubmission->deleted_by = Auth::id();
    }
}
