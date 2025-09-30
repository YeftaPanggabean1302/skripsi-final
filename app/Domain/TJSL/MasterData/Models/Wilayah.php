<?php

namespace App\Domain\TJSL\MasterData\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Wilayah extends Model
{
    use HasFactory;
    protected $table = 'wilayah_tjsl';

    public function lembagaPenerimaBantuan()
    {
        return $this->hasMany(LembagaPenerimaBantuan::class, 'wilayah_id', 'id');
    }
}
