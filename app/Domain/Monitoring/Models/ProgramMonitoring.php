<?php

namespace App\Domain\Monitoring\Models;

use App\Domain\Common\Models\Attachment;
use App\Domain\Proposal\Models\Proposal;
use App\Shareds\Traits\HasByUser;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\MorphMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class ProgramMonitoring extends Model
{
    use HasFactory,
        SoftDeletes,
        HasByUser;

    /**
     * The attributes that are mass assignable.
     *
     * @var string[]
     */
    protected $fillable = [
        'proposal_id',
        'progress',
    ];

    /**
     * Relation many-to-one in proposals table
     *
     * @return BelongsTo
     */
    public function proposal(): BelongsTo
    {
        return $this->belongsTo(Proposal::class);
    }

    /**
     * Relation morph-many in attachments table
     *
     * @return MorphMany
     */
    public function attachments(): MorphMany
    {
        return $this->morphMany(Attachment::class, 'attachmentable', 'module_type', 'module_id');
    }
}
