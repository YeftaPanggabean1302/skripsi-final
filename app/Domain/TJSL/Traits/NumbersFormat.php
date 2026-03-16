<?php

namespace App\Domain\TJSL\Traits;

trait NumbersFormat
{
    /**
     * Format a number to Rupiah currency format.
     *
     * @param mixed $value
     * @return string
     */
    public function formatRupiah($value)
    {
        if (!is_numeric($value)) {
            return $value;
        }
        return 'Rp ' . number_format($value, 0, ',', '.');
    }
}
