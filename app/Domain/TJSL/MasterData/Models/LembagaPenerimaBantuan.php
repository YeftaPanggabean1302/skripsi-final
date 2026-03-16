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

    public function wilayah()
    {
        return $this->belongsTo(Wilayah::class, 'wilayah_id');
    }

    public function status()
    {
        return $this->belongsTo(StatusTJSL::class, 'status_id', 'id');
    }

    public function proposal()
    {
        return $this->hasMany(Proposal::class, 'lembaga_penerima_bantuan_id');
    }

    public function user()
    {
        return $this->hasOne(\App\Domain\IAM\Models\User::class, 'beneficiary_id');
    }
}
