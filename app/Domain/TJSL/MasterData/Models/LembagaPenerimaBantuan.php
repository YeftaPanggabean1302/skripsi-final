<?php

namespace App\Domain\TJSL\MasterData\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class LembagaPenerimaBantuan extends Model
{
    use HasFactory;
    use SoftDeletes;

    protected $table = 'lembaga_penerima_bantuan_tjsl';
    protected $guarded = ['id'];

    public function kriteriaLembagaPenyalur()
    {
        return $this->belongsTo(KriteriaLembagaPenyalur::class, 'kriteria_id');
    }
}
