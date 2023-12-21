<?php

namespace App\Domain\MasterData\Models;

use App\Shareds\Traits\ActivityLogs;
use App\Shareds\Traits\HasByUser;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class SupportDocument extends Model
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
        'module',
        'document_types',
        'is_active',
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
     * Define an inverse one-to-many relationship.
     *
     * @return  \Illuminate\Database\Eloquent\Relations\BelongsTo
     */
    public function beneficiaryDocument(): \Illuminate\Database\Eloquent\Relations\BelongsTo
    {
        return $this->belongsTo(BeneficiaryDocument::class, 'support_document_id');
    }

    /**
     * Define a one-to-many relationship.
     *
     * @return  \Illuminate\Database\Eloquent\Relations\HasMany
     */
    public function beneficiaryDocuments(): \Illuminate\Database\Eloquent\Relations\HasMany
    {
        return $this->hasMany(BeneficiaryDocument::class, 'support_document_id');
    }
}
