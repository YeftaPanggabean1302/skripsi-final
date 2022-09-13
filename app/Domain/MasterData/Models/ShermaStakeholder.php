<?php

namespace App\Domain\MasterData\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasOne;

class ShermaStakeholder extends Model
{
    /**
     * The connection name for the model.
     *
     * @var string|null
     */
    protected $connection = 'sherma';

    /**
     * The table associated with the model.
     *
     * @var string
     */
    protected $table = 'stakeholders';

    /**
     * The "type" of the primary key ID.
     *
     * @var string
     */
    protected $keyType = 'string';

    /**
     * Indicates if the IDs are auto-incrementing.
     *
     * @var bool
     */
    public $incrementing = false;

    /**
     * The attributes that are mass assignable.
     *
     * @var string[]
     */
    protected $fillable = [
        'id',
        'position',
        'phone_number',
        'email',
        'additional',
        'name',
        'scr_division',
    ];

    /**
     * Method ini untuk deklasi relasi ke tabel stakeholders
     *
     * @return HasOne
     */
    public function stakeholder(): HasOne
    {
        return $this->hasOne(Stakeholder::class, 'sherma_stakeholder_id');
    }
}
