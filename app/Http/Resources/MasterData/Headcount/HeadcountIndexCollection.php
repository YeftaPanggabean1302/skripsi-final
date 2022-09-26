<?php

namespace App\Http\Resources\MasterData\Headcount;

use Illuminate\Http\Resources\Json\ResourceCollection;

class HeadcountIndexCollection extends ResourceCollection
{
    /**
     * The "data" wrapper that should be applied.
     *
     * @var string|null
     */
    public static $wrap = 'items';
}
