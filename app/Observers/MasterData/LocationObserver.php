<?php

namespace App\Observers\MasterData;

use App\Domain\MasterData\Models\Location;
use Illuminate\Support\Facades\Auth;

class LocationObserver
{
    /**
     * Handle the eloquent "creating" event.
     *
     * @param Location $location
     * @return void
     */
    public function creating(Location $location): void
    {
        $location->created_by = Auth::id();
        $location->updated_by = Auth::id();
    }

    /**
     * Handle the eloquent "updating" event.
     *
     * @param Location $location
     * @return void
     */
    public function updating(Location $location): void
    {
        $location->updated_by = Auth::id();
    }

    /**
     * Handle the eloquent "deleting" event.
     *
     * @param Location $location
     * @return void
     */
    public function deleting(Location $location): void
    {
        $location->deleted_by = Auth::id();
    }
}
