<?php

namespace App\Domain\MasterData\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasOne;

class ShermaGroupStakeholder extends Model
{
    /**
     * The connection name for the model.
     *
     * @var string|null
     */
    protected $connection = 'sherma';

    /**
     * The table associated with the model.
     *
     * @var string
     */
    protected $table = 'group_stakeholders';

    /**
     * The "type" of the primary key ID.
     *
     * @var string
     */
    protected $keyType = 'string';

    /**
     * Indicates if the IDs are auto-incrementing.
     *
     * @var bool
     */
    public $incrementing = false;

    /**
     * The attributes that are mass assignable.
     *
     * @var string[]
     */
    protected $fillable = [
        'id',
        'name',
        'description',
    ];

    /**
     * Method ini untuk relasi pivot ke tabel sherma stakeholders
     *
     * @return BelongsToMany
     */
    public function shermaStakeholders(): BelongsToMany
    {
        return $this->belongsToMany(ShermaStakeholder::class, 'pivot_group_stakeholders', 'group_stakeholder_id', 'stakeholder_id');
    }

    /**
     * Scope query get only group stakeholder name is 'TJSL'
     *
     * @param Builder $query
     * @return Builder
     */
    public function scopeOnyTjsl(Builder $query): Builder
    {
        return $query->whereName('TJSL');
    }
}
