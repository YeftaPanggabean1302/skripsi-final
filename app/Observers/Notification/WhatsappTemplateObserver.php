<?php

namespace App\Observers\Notification;

use App\Domain\Whatsapp\Models\WhatsappTemplate;
use Illuminate\Support\Facades\Auth;

class WhatsappTemplateObserver
{
    /**
     * Handle the eloquent "creating" event.
     *
     * @param WhatsappTemplate $whatsappTemplate
     * @return void
     */
    public function creating(WhatsappTemplate $whatsappTemplate): void
    {
        $whatsappTemplate->created_by = Auth::id();
        $whatsappTemplate->updated_by = Auth::id();
    }

    /**
     * Handle the eloquent "updating" event.
     *
     * @param WhatsappTemplate $whatsappTemplate
     * @return void
     */
    public function updating(WhatsappTemplate $whatsappTemplate): void
    {
        $whatsappTemplate->updated_by = Auth::id();
    }

    /**
     * Handle the eloquent "deleting" event.
     *
     * @param WhatsappTemplate $whatsappTemplate
     * @return void
     */
    public function deleting(WhatsappTemplate $whatsappTemplate): void
    {
        $whatsappTemplate->deleted_by = Auth::id();
    }
}
