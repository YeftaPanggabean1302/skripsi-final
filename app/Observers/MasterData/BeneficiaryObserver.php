<?php

namespace App\Observers\MasterData;

use App\Domain\MasterData\Models\Beneficiary;
use Illuminate\Support\Facades\Auth;

class BeneficiaryObserver
{
    /**
     * Handle the eloquent "creating" event.
     *
     * @param Beneficiary $beneficiary
     * @return void
     */
    public function creating(Beneficiary $beneficiary): void
    {
        $beneficiary->created_by = Auth::id();
        $beneficiary->updated_by = Auth::id();
    }

    /**
     * Handle the eloquent "updating" event.
     *
     * @param Beneficiary $beneficiary
     * @return void
     */
    public function updating(Beneficiary $beneficiary): void
    {
        $beneficiary->updated_by = Auth::id();
    }

    /**
     * Handle the eloquent "deleting" event.
     *
     * @param Beneficiary $beneficiary
     * @return void
     */
    public function deleting(Beneficiary $beneficiary): void
    {
        $beneficiary->deleted_by = Auth::id();
    }
}
