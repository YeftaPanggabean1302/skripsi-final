<?php

namespace App\Domain\MasterData\Models;

use App\Domain\Proposal\Models\Proposal;
use App\Shareds\Traits\ActivityLogs;
use App\Shareds\Traits\HasByUser;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class Stakeholder extends Model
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
        'sherma_stakeholder_id',
        'proposer',
        'department',
        'scr',
        'email1',
        'email2',
        'email3',
        'email4',
        'title',
        'name',
        'institution',
        'directorate',
        'address',
        'scr_division',
        'stakeholder_group',
        'phone1',
        'phone2',
        'phone3',
        'phone4',
        'mobile',
        'fax1',
        'fax2',
        'is_active',
        'created_by',
        'updated_by',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array
     */
    protected $casts = [
        'is_active' => 'boolean',
    ];

    /**
     * Method ini untuk deklasi relasi ke tabel db sherma stakeholders
     *
     * @return BelongsTo
     */
    public function shermaStakeholder(): BelongsTo
    {
        return $this->belongsTo(ShermaStakeholder::class, 'sherma_stakeholder_id');
    }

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
