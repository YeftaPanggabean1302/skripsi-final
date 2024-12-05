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

    public function formatRupiah($number) {
        $hasil_rupiah = "Rp " . number_format($number, 0, ',', '.');
        return $hasil_rupiah;
    }

    public function formatThousand($number) {
        $hasil_rupiah = number_format($number, 0, ',', '.');
        return $hasil_rupiah;
    }

}
