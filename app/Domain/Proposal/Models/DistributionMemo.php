<?php

namespace App\Domain\Proposal\Models;

use App\Shareds\Traits\HasByUser;
use Illuminate\Database\Eloquent\Model;
use App\Domain\Common\Models\Attachment;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class DistributionMemo extends Model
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
        'memo_number',
        'batch',
        'year',
        'description',
        'status'
    ];
   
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
     * Define a one-to-many relationship
     *
     * @return \Illuminate\Database\Eloquent\Relations\hasMany
     */
    public function proposalMemo(): \Illuminate\Database\Eloquent\Relations\hasMany
    {
        return $this->hasMany(ProposalDistributionMemo::class, 'distribution_memo_id');
    }
}
