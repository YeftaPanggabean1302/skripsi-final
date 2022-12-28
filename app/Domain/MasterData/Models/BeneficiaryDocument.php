<?php

namespace App\Domain\MasterData\Models;

use App\Shareds\Traits\ActivityLogs;
use App\Shareds\Traits\HasByUser;
use Illuminate\Database\Eloquent\Model;
use App\Domain\Common\Models\Attachment;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class BeneficiaryDocument extends Model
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
        'beneficiary_id',
        'support_document_id',
    ];

    /**
     * Define an inverse one-to-many relationship.
     *
     * @return  \Illuminate\Database\Eloquent\Relations\BelongsTo
     */
    public function beneficiary(): \Illuminate\Database\Eloquent\Relations\BelongsTo
    {
        return $this->belongsTo(Beneficiary::class);
    }

    /**
     * Define a one-to-many relationship.
     *
     * @return  \Illuminate\Database\Eloquent\Relations\HasOne
     */
    public function supportDocument(): \Illuminate\Database\Eloquent\Relations\HasOne
    {
        return $this->hasOne(SupportDocument::class, 'id', 'support_document_id');
    }

    /**
     * Define a polymorphic one-to-many relationship.
     *
     * @return \Illuminate\Database\Eloquent\Relations\MorphMany
     */
    public function attachments(): \Illuminate\Database\Eloquent\Relations\MorphMany
    {
        return $this->morphMany(Attachment::class, 'attachmentable', 'module_type', 'module_id');
    }

    /**
     * Define a polymorphic one-to-many relationship.
     *
     * @return \Illuminate\Database\Eloquent\Relations\MorphMany
     */
    public function attachmentsLatest(): \Illuminate\Database\Eloquent\Relations\MorphMany
    {
        return $this->morphMany(Attachment::class, 'attachmentable', 'module_type', 'module_id')->orderByDesc('id');
    }
}
