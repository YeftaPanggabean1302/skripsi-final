<?php

namespace App\Domain\Proposal\Models;

use App\Domain\Approval\Models\Approval;
use App\Domain\Common\Models\Attachment;
use App\Shareds\Traits\HasByUser;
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
     * Relasi one-to-many ke tabel attachments, dengan ordering DESC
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
     * Relasi one-to-many ke tabel approvals, dengan ordering DESC
     *
     * @return \Illuminate\Database\Eloquent\Relations\MorphMany
     */
    public function approvals(): \Illuminate\Database\Eloquent\Relations\MorphMany
    {
        return $this->morphMany(Approval::class, 'approvalable', 'module_type', 'module_id')->orderByDesc('id');
    }
}
