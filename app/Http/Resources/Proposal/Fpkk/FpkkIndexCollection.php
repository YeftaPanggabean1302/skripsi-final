<?php

namespace App\Http\Resources\Proposal\Fpkk;

use Illuminate\Http\Resources\Json\ResourceCollection;

class FpkkIndexCollection extends ResourceCollection
{
    /**
     * The "data" wrapper that should be applied.
     *
     * @var string|null
     */
    public static $wrap = 'items';
}
