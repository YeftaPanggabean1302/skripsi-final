<?php

namespace App\Providers;

use App\Events\ApprovalEvent;
use App\Events\FPKKHeadcountApproved;
use Illuminate\Support\Facades\Event;
use Illuminate\Auth\Events\Registered;
use App\Listeners\LogHeadcountTransaction;
use App\Listeners\ProposalApprovalNotification;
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
            ProposalApprovalNotification::class,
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
