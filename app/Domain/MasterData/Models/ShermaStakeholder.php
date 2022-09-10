<?php

namespace App\Domain\MasterData\Models;

use Illuminate\Database\Eloquent\Model;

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
}
