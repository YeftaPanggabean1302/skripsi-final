<?php

namespace App\Events;

use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class ApprovalEvent
{
    use Dispatchable;
    use InteractsWithSockets;
    use SerializesModels;

    /**
     * Create a new event instance.
     *
     * @param mixed $data
     * @param string|array $role
     * @param string $trigger
     * @param string|null $reminder_name
     * @param bool $is_reminder
     */
    public function __construct(
        public mixed $data,
        public string|array $role,
        public string $trigger,
        public string|null $reminder_name = null,
        public bool $is_reminder = false,
    ) {
    }
}
