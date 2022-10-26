<?php

namespace App\Providers;

use App\Events\ApprovalEvent;
use App\Events\FPKKHeadcountApproved;
use App\Listeners\Bast\BastApprovalListener;
use App\Listeners\Bast\BastApprovedRejectedListener;
use App\Listeners\Bast\BastFeedbackRevisionListener;
use Illuminate\Auth\Events\Registered;
use App\Listeners\LogHeadcountTransaction;
use App\Listeners\Pks\PksApprovalListener;
use App\Listeners\Spm\SpmApprovalListener;
use App\Listeners\Fpkk\FpkkApprovalListener;
use App\Listeners\Pks\PksApprovedRejectedListener;
use App\Listeners\Pks\PksFeedbackRevisionListener;
use App\Listeners\Spm\SpmApprovedRejectedListener;
use App\Listeners\Spm\SpmFeedbackRevisionListener;
use App\Listeners\Fpkk\FpkkApprovedRejectedListener;
use App\Listeners\Fpkk\FpkkFeedbackRevisionListener;
use App\Listeners\Proposal\ProposalApprovalListener;
use App\Listeners\LegalReview\LegalReviewApprovalListener;
use App\Listeners\Proposal\ProposalApprovedRejectedListener;
use App\Listeners\Proposal\ProposalFeedbackRevisionListener;
use Illuminate\Auth\Listeners\SendEmailVerificationNotification;
use App\Listeners\LegalReview\LegalReviewApprovedRejectedListener;
use App\Listeners\LegalReview\LegalReviewFeedbackRevisionListener;
use App\Listeners\DistributionMemo\DistributionMemoApprovalListener;
use App\Listeners\DistributionMemo\DistributionMemoApprovedRejectedListener;
use App\Listeners\DistributionMemo\DistributionMemoFeedbackRevisionListener;
use App\Listeners\LegalReviewSubmission\LegalReviewSubmissionApprovalListener;
use App\Listeners\LegalReviewSubmission\LegalReviewSubmissionSendToPicDhListener;
use Illuminate\Foundation\Support\Providers\EventServiceProvider as ServiceProvider;
use App\Listeners\LegalReviewSubmission\LegalReviewSubmissionApprovedRejectedListener;
use App\Listeners\LegalReviewSubmission\LegalReviewSubmissionFeedbackRevisionListener;

class EventServiceProvider extends ServiceProvider
{
    /**
     * The event listener mappings for the application.
     *
     * @var array
     */
    protected $listen = [
        Registered::class => [
            SendEmailVerificationNotification::class,
        ],
        FPKKHeadcountApproved::class => [
            LogHeadcountTransaction::class,
        ],
        ApprovalEvent::class => [
            ProposalApprovalListener::class,
            ProposalApprovedRejectedListener::class,
            ProposalFeedbackRevisionListener::class,

            DistributionMemoApprovalListener::class,
            DistributionMemoApprovedRejectedListener::class,
            DistributionMemoFeedbackRevisionListener::class,

            LegalReviewSubmissionApprovalListener::class,
            LegalReviewSubmissionApprovedRejectedListener::class,
            LegalReviewSubmissionFeedbackRevisionListener::class,
            LegalReviewSubmissionSendToPicDhListener::class,

            LegalReviewApprovalListener::class,
            LegalReviewApprovedRejectedListener::class,
            LegalReviewFeedbackRevisionListener::class,

            PksApprovalListener::class,
            PksApprovedRejectedListener::class,
            PksFeedbackRevisionListener::class,

            FpkkApprovalListener::class,
            FpkkApprovedRejectedListener::class,
            FpkkFeedbackRevisionListener::class,

            BastApprovalListener::class,
            BastApprovedRejectedListener::class,
            BastFeedbackRevisionListener::class,

            SpmApprovalListener::class,
            SpmApprovedRejectedListener::class,
            SpmFeedbackRevisionListener::class,
        ],
    ];

    /**
     * Register any events for your application.
     *
     * @return void
     */
    public function boot()
    {
        //
    }
}
