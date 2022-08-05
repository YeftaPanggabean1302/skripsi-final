<?php

namespace App\Domain\MasterData\Models;

use App\Shareds\Traits\HasByUser;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Location extends Model
{
    use SoftDeletes,
        HasByUser;

    /**
     * The attributes that are mass assignable.
     *
     * @var array
     */
    protected $fillable = [
        'name',
        'province',
        'city',
        'district',
        'postal_code',
        'village',
    ];
}
