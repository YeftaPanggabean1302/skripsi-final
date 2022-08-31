<?php

namespace App\Domain\Proposal\Models;

use App\Domain\Common\Models\Attachment;
use App\Domain\Proposal\Enums\ProposalStatus;
use App\Shareds\Traits\HasByUser;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Survey extends Model
{
    use HasFactory,
        HasByUser;

    /**
     * The attributes that are mass assignable.
     *
     * @var string[]
     */
    protected $fillable = [
        'proposal_id',
        'condition',
        'status',
    ];

    /**
     * Relasi one-to-many ke tabel attachments
     *
     * @return \Illuminate\Database\Eloquent\Relations\MorphMany
     */
    public function attachments(): \Illuminate\Database\Eloquent\Relations\MorphMany
    {
        return $this->morphMany(Attachment::class, 'attachmentable', 'module_type', 'module_id')->orderByDesc('id');
    }

    /**
     * Relasi many-to-one ke tabel proposals
     *
     * @return \Illuminate\Database\Eloquent\Relations\BelongsTo
     */
    public function proposal(): \Illuminate\Database\Eloquent\Relations\BelongsTo
    {
        return $this->belongsTo(Proposal::class);
    }

    /**
     * Scope query berdasarkan status=proses
     *
     * @param Builder $query
     * @return Builder
     */
    public function scopeStatusProcess(Builder $query): Builder
    {
        return $query->where('status', ProposalStatus::PROCESS);
    }
}
