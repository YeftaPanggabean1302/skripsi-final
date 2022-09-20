<?php

namespace App\Domain\Common\Models;

use App\Shareds\Traits\HasByUser;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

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
    ];

    /**
     * Define a polymorphic, inverse one-to-one or many relationship.
     *
     * @return \Illuminate\Database\Eloquent\Relations\MorphTo
     */
    public function phaseable(): \Illuminate\Database\Eloquent\Relations\MorphTo
    {
        return $this->morphTo();
    }

    /** 
     * scope ini untuk mengambil phase yang memiliki status approved
     * 
     * @param string $status
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopeApproved(string $status) {
        return $this->where('status', $status);
    }
}
