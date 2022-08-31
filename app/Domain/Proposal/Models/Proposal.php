<?php

namespace App\Domain\Proposal\Models;

use App\Domain\MasterData\Models\Location;
use App\Domain\MasterData\Models\Sector;
use App\Shareds\Traits\HasByUser;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Spatie\Activitylog\LogOptions;
use Spatie\Activitylog\Traits\LogsActivity;

class Proposal extends Model
{
    use HasFactory,
        HasByUser,
        SoftDeletes,
        LogsActivity;

    /**
     * The attributes that are mass assignable.
     *
     * @var string[]
     */
    protected $fillable = [
        'sector_id',
        'location_id',
        'beneficiary_id',
        'stakeholder_id',
        'proposal_number',
        'title',
        'type',
        'number_of_beneficary',
        'proposed_budget',
        'approved_budget',
        'description',
        'phase',
        'is_rejected',
        'need_a_survey',
        'is_draft',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array
     */
    protected $casts = [
        'is_rejected' => 'boolean',
        'need_a_survey' => 'boolean',
        'is_draft' => 'boolean',
    ];

    /**
     * Relasi many to one ke tabel sectors
     *
     * @return \Illuminate\Database\Eloquent\Relations\BelongsTo
     */
    public function sector(): \Illuminate\Database\Eloquent\Relations\BelongsTo
    {
        return $this->belongsTo(Sector::class);
    }

    /**
     * Relasi many to one ke tabel locations
     *
     * @return \Illuminate\Database\Eloquent\Relations\BelongsTo
     */
    public function location(): \Illuminate\Database\Eloquent\Relations\BelongsTo
    {
        return $this->belongsTo(Location::class);
    }

    /**
     * Relasi one to one ke tabel fsas
     *
     * @return \Illuminate\Database\Eloquent\Relations\HasOne
     */
    public function fsa(): \Illuminate\Database\Eloquent\Relations\HasOne
    {
        return $this->hasOne(Fsa::class);
    }

    /**
     * Relasi one to one ke tabel surveys
     *
     * @return \Illuminate\Database\Eloquent\Relations\HasOne
     */
    public function survey(): \Illuminate\Database\Eloquent\Relations\HasOne
    {
        return $this->hasOne(Survey::class);
    }

    /**
     * Relasi one to many ke tabel proposal distribution memo
     *
     * @return \Illuminate\Database\Eloquent\Relations\HasMany
     */
    public function proposalMemo(): \Illuminate\Database\Eloquent\Relations\HasMany
    {
        return $this->hasMany(ProposalDistributionMemo::class, 'proposal_id');
    }

    /**
     * @return LogOptions
     */
    public function getActivitylogOptions(): LogOptions
    {
        return LogOptions::defaults()
            ->logFillable()
            ->logOnlyDirty()
            ->setDescriptionForEvent(fn(string $eventName) => trans("generals.event.{$eventName}") . ' data proposal');
    }
}
