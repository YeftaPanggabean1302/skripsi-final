<?php

namespace App\Http\Resources\Proposal\DistributionMemo;

use Illuminate\Http\Resources\Json\ResourceCollection;

class MemoIndexCollection extends ResourceCollection
{
    /**
     * The "data" wrapper that should be applied.
     *
     * @var string|null
     */
    public static $wrap = 'items';
}
