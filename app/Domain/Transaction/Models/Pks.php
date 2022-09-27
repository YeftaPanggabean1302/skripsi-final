<?php

namespace App\Domain\Transaction\Models;

use App\Domain\Common\Models\Attachment;
use App\Domain\MasterData\Models\BeneficiaryDocument;
use App\Domain\Proposal\Models\Proposal;
use App\Shareds\Traits\HasByUser;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\MorphOne;
use Illuminate\Database\Eloquent\SoftDeletes;

class Pks extends Model
{
    use HasFactory,
        HasByUser,
        SoftDeletes;

    /**
     * Custom class morph for multiple relation in one table
     *
     * @var mixed|null
     */
    protected mixed $morphClass = null;

    /**
     * The attributes that are mass assignable.
     *
     * @var string[]
     */
    protected $fillable = [
        'proposal_id',
        'pks_number',
        'description',
        'status',
    ];

    /**
     * Get the class name for polymorphic relations.
     *
     * @return string
     */
    public function getMorphClass(): string
    {
        return $this->morphClass? : self::class;
    }

    /**
     * Relasi one-to-one ke tabel attachment
     *
     * @return MorphOne
     */
    public function attachmentSheet(): MorphOne
    {
        $this->morphClass = self::class . '.sheet';

        return $this->morphOne(Attachment::class, 'attachmentable', 'module_type', 'module_id')->orderByDesc('id');
    }

    /**
     * Relasi one-to-one ke tabel attachment
     *
     * @return MorphOne
     */
    public function attachmentFinal(): MorphOne
    {
        $this->morphClass = self::class . '.final';

        return $this->morphOne(Attachment::class, 'attachmentable', 'module_type', 'module_id')->orderByDesc('id');
    }

    /**
     * Relasi one-to-many ke tabel proposals
     *
     * @return BelongsTo
     */
    public function proposal(): BelongsTo
    {
        return $this->belongsTo(Proposal::class);
    }

    /**
     * Relasi pivot many-to-many ke tabel beneficiary_documents
     *
     * @return BelongsToMany
     */
    public function beneficiaryDocuments(): BelongsToMany
    {
        return $this->belongsToMany(BeneficiaryDocument::class);
    }

    /**
     * Relasi meny-to-many dengan tabel pivot
     *
     * @return BelongsToMany
     */
    public function legalReviewSubmissionPksUser(): BelongsToMany
    {
        return $this->belongsToMany(LegalReviewSubmission::class, 'legal_review_submission_pks_user')->withPivot('user_id');
    }
}
