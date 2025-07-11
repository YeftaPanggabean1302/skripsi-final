<?php

namespace App\Domain\TJSL\MasterData\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class PksTjsl extends Model
{
    use HasFactory;
    use SoftDeletes;

    protected $table = 'perjanjian_kerjasama_tjsl';

    protected $guarded = ['id'];

    public function suratPernyataan(){
        return $this->belongsTo(SuratPernyataan::class, 'surat_pernyataan_id', 'id');
    }

    public function status(){
        return $this->belongsTo(StatusTJSL::class, 'status_id', 'id');
    }
}
