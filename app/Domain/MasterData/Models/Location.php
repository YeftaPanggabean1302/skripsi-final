<?php

namespace App\Domain\MasterData\Models;

use App\Domain\Proposal\Models\Proposal;
use App\Shareds\Traits\ActivityLogs;
use App\Shareds\Traits\HasByUser;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class Location extends Model
{
    use SoftDeletes,
        HasByUser,
        ActivityLogs;

    /**
     * The attributes that are mass assignable.
     *
     * @var array
     */
    protected $fillable = [
        'village',
        'district',
        'city',
        'province',
        'postal_code',
        'region'
    ];

    /**
     * Define a one-to-many relationship.
     *
     * @return HasMany
     */
    public function proposals(): HasMany
    {
        return $this->hasMany(Proposal::class);
    }
}
