<?php

namespace App\Http\Resources\Transaction\DraftPks\Beneficiary;

use Illuminate\Http\Resources\Json\ResourceCollection;

class BeneficiaryDocumentCollection extends ResourceCollection
{
    /**
     * The "data" wrapper that should be applied.
     *
     * @var string|null
     */
    public static $wrap = 'items';
}
