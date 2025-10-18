<?php

namespace App\Domain\TJSL\MasterData\Models;

use App\Domain\Proposal\Models\Proposal;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class MapsTjsl extends Model
{
    use SoftDeletes;
    use HasFactory;

    protected $table = 'maps_tjsl';

    protected $guarded = ['id'];

    public function requestable()
    {
        return $this->morphTo();
    }

    // public function proposal()
    // {
    //     return $this->belongsTo(Proposal::class, 'proposal_id');
    // }
}
