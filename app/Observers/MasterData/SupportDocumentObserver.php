<?php

namespace App\Observers\MasterData;

use App\Domain\MasterData\Models\SupportDocument;
use Illuminate\Support\Facades\Auth;

class SupportDocumentObserver
{
    /**
     * Handle the eloquent "creating" event.
     *
     * @param SupportDocument $supportDocument
     * @return void
     */
    public function creating(SupportDocument $supportDocument): void
    {
        $supportDocument->created_by = Auth::id();
        $supportDocument->updated_by = Auth::id();
    }

    /**
     * Handle the eloquent "updating" event.
     *
     * @param SupportDocument $supportDocument
     * @return void
     */
    public function updating(SupportDocument $supportDocument): void
    {
        $supportDocument->updated_by = Auth::id();
    }

    /**
     * Handle the eloquent "deleting" event.
     *
     * @param SupportDocument $supportDocument
     * @return void
     */
    public function deleting(SupportDocument $supportDocument): void
    {
        $supportDocument->deleted_by = Auth::id();
    }
}
