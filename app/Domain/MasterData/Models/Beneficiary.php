<?php

namespace App\Domain\MasterData\Models;

use App\Domain\Proposal\Models\Proposal;
use App\Shareds\Traits\ActivityLogs;
use App\Shareds\Traits\HasByUser;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class Beneficiary extends Model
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
        'beneficiary_number',
        'company_name',
        'address',
        'pic_name1',
        'pic_name2',
        'position1',
        'position2',
        'bank_ref_name',
        'bank_name',
        'bank_account_number',
        'bank_branch_office',
    ];

    /**
     * Define a one-to-many relationship.
     *
     * @return  \Illuminate\Database\Eloquent\Relations\HasMany
     */
    public function beneficiaryDocument(): \Illuminate\Database\Eloquent\Relations\HasMany
    {
        return $this->hasMany(BeneficiaryDocument::class, 'beneficiary_id');
    }

    /**
     * Define a one-to-many relationship
     *
     * @return hasMany
     */
    public function proposals(): hasMany
    {
        return $this->hasMany(Proposal::class);
    }
}
