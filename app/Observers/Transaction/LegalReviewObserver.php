<?php

namespace App\Observers\Transaction;

use App\Domain\Transaction\Models\LegalReview;
use Illuminate\Support\Facades\Auth;

class LegalReviewObserver
{
    /**
     * Handle the eloquent "creating" event.
     *
     * @param LegalReview $legalReview
     * @return void
     */
    public function creating(LegalReview $legalReview): void
    {
        $legalReview->created_by = Auth::id();
        $legalReview->updated_by = Auth::id();
    }

    /**
     * Handle the eloquent "updating" event.
     *
     * @param LegalReview $legalReview
     * @return void
     */
    public function updating(LegalReview $legalReview): void
    {
        $legalReview->updated_by = Auth::id();
    }

    /**
     * Handle the eloquent "deleting" event.
     *
     * @param LegalReview $legalReview
     * @return void
     */
    public function deleting(LegalReview $legalReview): void
    {
        $legalReview->deleted_by = Auth::id();
    }
}
