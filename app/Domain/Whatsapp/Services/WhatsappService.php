<?php

namespace App\Domain\Whatsapp\Services;

class WhatsappService
{
    /**
     * Sending message process with provider jatis
     *
     * @param WhatsappTemplate $whatsappTemplate
     * @return void
     */
    public function sendMessage(
        WhatsappTemplate $whatsappTemplate
    ): void {
        (new JatisWhatsappService())
            ->connect()
            ->contacts($whatsappTemplate->receivers)
            ->messages($whatsappTemplate);
    }
}
