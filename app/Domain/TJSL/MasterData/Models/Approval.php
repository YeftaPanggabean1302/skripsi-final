<?php

namespace App\Domain\TJSL\MasterData\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Approval extends Model
{
    use HasFactory;

    protected $table = 'approval_tjsl';

    protected $guarded = ['id'];

    protected $casts = [
        'approval_date' => 'date:Y-m-d',
    ];

    public function requestable()
    {
        return $this->morphTo();
    }

}
