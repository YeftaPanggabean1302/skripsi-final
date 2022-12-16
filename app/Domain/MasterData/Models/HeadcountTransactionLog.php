<?php

namespace App\Domain\MasterData\Models;

use App\Domain\IAM\Models\User;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class HeadcountTransactionLog extends Model
{
    use HasFactory;

    /**
     * Set the model to only store created_at timestamp.
     *
     */
    const UPDATED_AT = null;

    /**
     * The attributes that are mass assignable.
     *
     * @var string[]
     */
    protected $fillable = [
        'budget_amount',
        'description',
        'headcount_id',
        'created_by',
    ];

    /**
     * Define a one-to-onerelationship
     *
     * @return BelongsTo
     */
    public function headcount(): BelongsTo
    {
        return $this->belongsTo(Headcount::class, 'headcount_id');
    }

    /**
     * Relation created_by belongs to users
     *
     * @return BelongsTo
     */
    public function createdBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }
}
