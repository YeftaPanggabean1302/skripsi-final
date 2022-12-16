<?php

namespace App\Shareds\Traits;

use App\Domain\IAM\Models\User;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

trait HasByUser
{
    /**
     * Relation created_by belongs to users
     *
     * @return BelongsTo
     */
    public function createdBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    /**
     * Relation updated_by belongs to users
     *
     * @return BelongsTo
     */
    public function updatedBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'updated_by');
    }

    /**
     * Relation deleted_by belongs to users
     *
     * @return BelongsTo
     */
    public function deletedBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'deleted_by');
    }
}
