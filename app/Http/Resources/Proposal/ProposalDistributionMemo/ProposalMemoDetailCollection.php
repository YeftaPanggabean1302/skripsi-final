<?php

namespace App\Http\Resources\Proposal\ProposalDistributionMemo;

use Illuminate\Http\Resources\Json\ResourceCollection;

class ProposalMemoDetailCollection extends ResourceCollection
{
    /**
     * The "data" wrapper that should be applied.
     *
     * @var string|null
     */
    public static $wrap = 'items';
}
