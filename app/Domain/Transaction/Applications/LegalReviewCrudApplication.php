<?php

namespace App\Domain\Transaction\Applications;

use App\Domain\Transaction\Services\LegalReviewService;

class LegalReviewCrudApplication
{
    public function __construct(
        private readonly LegalReviewService $legalReviewService,
    )
    {
    }
}
