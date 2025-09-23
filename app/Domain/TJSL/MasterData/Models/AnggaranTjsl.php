<?php

namespace App\Domain\TJSL\MasterData\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class AnggaranTjsl extends Model
{
    use HasFactory;
    use SoftDeletes;

    protected $table = 'anggaran_tjsl';

    protected $guarded = ['id'];

    public function anggaranDetails()
    {
        return $this->hasMany(AnggaranDetailTjsl::class, 'anggaran_tjsl_id');
    }

    public function status()
    {
        return $this->belongsTo(StatusTJSL::class, 'status_id');
    }

    public function tema()
    {
        return $this->belongsTo(Tema::class, 'tema_id');
    }
}
