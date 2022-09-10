<?php

namespace App\Domain\MasterData\Models;

use App\Shareds\Traits\HasByUser;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Stakeholder extends Model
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
        'proposer',
        'department',
        'scr',
        'email1',
        'email2',
        'email3',
        'email4',
        'title',
        'name',
        'institution',
        'directorate',
        'address',
        'scr_division',
        'stakeholder_group',
        'phone1',
        'phone2',
        'phone3',
        'phone4',
        'mobile',
        'fax1',
        'fax2',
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
}
