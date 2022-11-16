<?php

namespace App\Notifications\Channels;

use App\Domain\Whatsapp\Services\WhatsappService;

class Whatsapp
{
    /**
     * Undocumented function
     *
     * @param mixed $notifiable
     * @param mixed $notification
     * @return void
     */
    public function send($notifiable, $notification): void
    {
        $message = $notification->toWhatsapp($notifiable);

        (new WhatsappService())->sendMessage($message);
    }
}
