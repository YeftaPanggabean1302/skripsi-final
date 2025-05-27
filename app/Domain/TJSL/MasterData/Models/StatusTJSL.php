<?php

namespace App\Domain\TJSL\MasterData\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class StatusTJSL extends Model
{
    use HasFactory;

    protected $table = 'status_tjsl';

   public function proposal()
    {
        return $this->hasMany(Proposal::class, 'status_proposal_id', 'id');
    }

}
