<?php

namespace App\Events;

use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class ApprovalEvent
{
    use Dispatchable, InteractsWithSockets, SerializesModels;

    /**
     * Create a new event instance.
     *
     * @param mixed $data
     * @param string $role
     * @param string $trigger
     */
    public function __construct(
        public mixed $data,
        public string $role,
        public string $trigger
    )
    {
    }
}
