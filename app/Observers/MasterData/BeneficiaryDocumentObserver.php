<?php

namespace App\Observers\MasterData;

use App\Domain\MasterData\Models\BeneficiaryDocument;
use Illuminate\Support\Facades\Auth;

class BeneficiaryDocumentObserver
{
    /**
     * Handle the eloquent "creating" event.
     *
     * @param BeneficiaryDocument $beneficiaryDocument
     * @return void
     */
    public function creating(BeneficiaryDocument $beneficiaryDocument): void
    {
        $beneficiaryDocument->created_by = Auth::id();
        $beneficiaryDocument->updated_by = Auth::id();
    }

    /**
     * Handle the eloquent "updating" event.
     *
     * @param BeneficiaryDocument $beneficiaryDocument
     * @return void
     */
    public function updating(BeneficiaryDocument $beneficiaryDocument): void
    {
        $beneficiaryDocument->updated_by = Auth::id();
    }

    /**
     * Handle the eloquent "deleting" event.
     *
     * @param BeneficiaryDocument $beneficiaryDocument
     * @return void
     */
    public function deleting(BeneficiaryDocument $beneficiaryDocument): void
    {
        $beneficiaryDocument->deleted_by = Auth::id();
    }
}
