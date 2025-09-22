<?php

namespace App\Domain\TJSL\MasterData\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class CovenantDetails extends Model
{
    use HasFactory;
    use SoftDeletes;

    protected $table = 'covenant_details_tjsl';

    protected $guarded = ['id'];

    public function approvals()
    {
        return $this->morphMany(Approval::class, 'requestable');
    }

    public function status()
    {
        return $this->belongsTo(StatusTJSL::class, 'status_id', 'id');
    }
}
