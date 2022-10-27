<?php

namespace App\Domain\Whatsapp\Services;

use App\Domain\Whatsapp\Models\WhatsappAuth;
use App\Domain\Whatsapp\Models\WhatsappContact;
use App\Domain\Whatsapp\Models\WhatsappMessage;

class WhatsappService
{
    public function sendMessage(
        WhatsappTemplate $whatsappTemplate
    ): void {
        (new JatisWhatsappService())
            ->connect()
            ->contacts($whatsappTemplate->receivers)
            ->messages($whatsappTemplate);
    }
}
