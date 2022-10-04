<?php

namespace App\Events;

use Illuminate\Queue\SerializesModels;
use App\Domain\MasterData\Models\Headcount;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Broadcasting\InteractsWithSockets;

class UserApproveFPKKHeadcount
{
    use Dispatchable, InteractsWithSockets, SerializesModels;

    public $headcountData;
    public $proposalBudget;

    /**
     * Create a new event instance.
     *
     * @return void
     */
    public function __construct(Headcount $headcount, float $proposalBudget)
    {
        $this->headcountData = $headcount;
        $this->proposalBudget = $proposalBudget;
    }
}
