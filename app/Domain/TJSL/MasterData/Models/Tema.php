<?php

namespace App\Domain\TJSL\MasterData\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Tema extends Model
{
    use HasFactory;
    protected $table = 'tema_tjsl';

    public function proposal()
    {
        return $this->hasMany(Proposal::class, 'tema_id', 'id');
    }
}
