<?php

namespace App\Http\Resources\Proposal\Bast;

use Illuminate\Http\Resources\Json\ResourceCollection;

class BastIndexCollection extends ResourceCollection
{
    /**
     * The "data" wrapper that should be applied.
     *
     * @var string|null
     */
    public static $wrap = 'items';
}
