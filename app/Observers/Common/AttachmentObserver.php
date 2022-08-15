<?php

namespace App\Observers\Common;

use App\Domain\Common\Models\Attachment;
use Illuminate\Support\Facades\Auth;

class AttachmentObserver
{
    /**
     * Handle the eloquent "creating" event.
     *
     * @param Attachment $attachment
     * @return void
     */
    public function creating(Attachment $attachment): void
    {
        $attachment->created_by = Auth::id();
        $attachment->updated_by = Auth::id();
    }

    /**
     * Handle the eloquent "updating" event.
     *
     * @param Attachment $attachment
     * @return void
     */
    public function updating(Attachment $attachment): void
    {
        $attachment->updated_by = Auth::id();
    }
}
