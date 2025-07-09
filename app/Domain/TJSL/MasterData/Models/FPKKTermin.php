<?php

namespace App\Domain\TJSL\MasterData\Models;

use Illuminate\Database\Eloquent\Model;

class FPKKTermin extends Model
{
    protected $table = 'fpkk_termin_tjsl';

    protected $guarded = ['id'];

    public function fpkk()
    {
        return $this->belongsTo(FPKK::class, 'fpkk_id');
    }
}
