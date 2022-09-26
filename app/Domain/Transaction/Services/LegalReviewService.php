<?php

namespace App\Domain\Transaction\Services;

use App\Domain\Transaction\Models\LegalReview;
use App\Shareds\BaseService;

class LegalReviewService extends BaseService
{
    /**
     * Daftarkan relasi dari entity yang ingin digunakan
     *
     * @var array
     */
    protected $with = [
        'legalReviewSubmission',
        'pks',
        'attachments',
        'approvals',
        'phases',
        'activities',
    ];

    public function __construct(private readonly LegalReview $legalReview)
    {
        parent::__construct($this->legalReview);
    }
}
