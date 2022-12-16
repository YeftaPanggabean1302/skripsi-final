<?php

namespace App\Http\Resources\Transaction\Spm;

use Illuminate\Http\Resources\Json\ResourceCollection;

class SpmIndexCollection extends ResourceCollection
{
    /**
     * The "data" wrapper that should be applied.
     *
     * @var string|null
     */
    public static $wrap = 'items';
}
