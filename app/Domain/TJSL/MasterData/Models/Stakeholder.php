<?php

namespace App\Domain\TJSL\MasterData\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Stakeholder extends Model
{
    use HasFactory;
    use SoftDeletes;

    protected $table = 'stakeholder_tjsl';

    protected $guarded = ['id'];

    public function partai()
    {
        return $this->belongsTo(PartaiTJSL::class, 'partai_id');
    }

    public function jenis_stakeholder()
    {
        return $this->belongsTo(JenisStakeholder::class, 'jenis_stakeholder_id');

    }
}
