<?php

namespace App\Listeners;

use Illuminate\Support\Facades\Auth;

class LogHeadcountTransaction
{
    /**
     * Create the event listener.
     *
     * @return void
     */
    public function __construct()
    {
        //
    }

    /**
     * Handle the event.
     *
     * @param  object  $event
     * @return void
     */
    public function handle($event)
    {
        $headcountData = $event->headcountData;
        $proposalBudget = $event->proposalBudget; 
        $causer = Auth::user()->id;

        $message = Auth::user()->name . ' telah mengambil mengambil dana sebesar Rp. ' . number_format($proposalBudget, 0, ',', '.') . " pada data Headcount {$headcountData->headcount_load}";

        $headcountData->transactionLogs()->create([
            'budget_amount' => $proposalBudget,
            'description' => $message,
            'headcount_id' => $headcountData->id,
            'created_by' => $causer,
        ]);
    }
}
