<?php

namespace App\Providers;

use App\Events\ApprovalEvent;
use App\Events\FPKKHeadcountApproved;
use App\Listeners\DistributionMemo\DistributionMemoApprovalListener;
use App\Listeners\DistributionMemo\DistributionMemoApprovedRejectedListener;
use App\Listeners\DistributionMemo\DistributionMemoFeedbackRevisionListener;
use App\Listeners\Proposal\ProposalApprovedRejectedListener;
use App\Listeners\Proposal\ProposalFeedbackRevisionListener;
use Illuminate\Auth\Events\Registered;
use App\Listeners\LogHeadcountTransaction;
use App\Listeners\Proposal\ProposalApprovalListener;
use Illuminate\Auth\Listeners\SendEmailVerificationNotification;
use Illuminate\Foundation\Support\Providers\EventServiceProvider as ServiceProvider;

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
