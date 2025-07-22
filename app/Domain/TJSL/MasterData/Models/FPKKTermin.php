<?php

namespace App\Domain\TJSL\MasterData\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class FPKKTermin extends Model
{
    use SoftDeletes;

    protected $table = 'fpkk_termin_tjsl';

    protected $guarded = ['id'];

    public function fpkk()
    {
        return $this->belongsTo(FPKK::class, 'fpkk_id');
    }
}
