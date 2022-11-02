<?php

namespace App\Domain\Common\Models;

use App\Domain\Common\Enums\PhaseStatus;
use App\Domain\IAM\Models\Role;
use App\Shareds\Traits\HasByUser;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\MorphTo;

class Phase extends Model
{
    use HasFactory,
        HasByUser;

    /**
     * The attributes that are mass assignable.
     *
     * @var string[]
     */
    protected $fillable = [
        'user_id',
        'role_id',
        'status',
        'description',
        'approved_by'
    ];

    /**
     * Define a polymorphic, inverse one-to-one or many relationship.
     *
     * @return MorphTo
     */
    public function phaseable(): MorphTo
    {
        return $this->morphTo();
    }

    /**
     * Relasi many to one of roles table
     *
     * @return BelongsTo
     */
    public function role(): BelongsTo
    {
        return $this->belongsTo(Role::class);
    }

    /**
     * Scope ini untuk query data berdasarkan status pending dan feedback
     *
     * @param Builder $query
     * @return Builder
     */
    public function scopeNotApproved(Builder $query): Builder
    {
        return $query->whereIn('status', [PhaseStatus::PENDING, PhaseStatus::FEEDBACK])->orderBy('id');
    }

    /** 
     * scope ini untuk mengambil phase yang memiliki status approved
     * 
     * @param string $status
     * @return Builder
     */
    public function scopeApproved(string $status): Builder
    {
        return $this->where('status', $status);
    }
}
