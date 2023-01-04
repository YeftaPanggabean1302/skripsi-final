<?php

namespace App\Domain\MasterData\Models;

use App\Domain\Proposal\Models\Proposal;
use App\Shareds\Traits\ActivityLogs;
use App\Shareds\Traits\HasByUser;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\hasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class Sector extends Model
{
    use HasFactory,
        SoftDeletes,
        HasByUser,
        ActivityLogs;

    /**
     * The attributes that are mass assignable.
     *
     * @var string[]
     */
    protected $fillable = [
        'name',
        'description',
        'year',
        'budget_amount',
        'is_active',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array
     */
    protected $casts = [
        'year' => 'integer',
        'budget_amount' => 'float',
        'is_active' => 'boolean',
    ];

    /**
     * Define a one-to-many relationship
     *
     * @return hasMany
     */
    public function proposals(): hasMany
    {
        return $this->hasMany(Proposal::class);
    }
}
