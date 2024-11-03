<?php

namespace App\Domain\PUMK\MasterData\Traits;

use Carbon\Carbon;
use Illuminate\Support\Facades\DB;

trait NumbersFormat
{
    public function parseToDecimal($value = 0)
    {
        $number = (int)preg_replace('/\./', '', $value);
        return $number;
    }
}
