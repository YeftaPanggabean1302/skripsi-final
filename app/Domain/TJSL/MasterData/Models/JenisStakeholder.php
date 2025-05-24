<?php

namespace App\Domain\TJSL\MasterData\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class JenisStakeholder extends Model
{
    use HasFactory;
    use SoftDeletes;

    protected $table = 'jenis_stakeholder_tjsl';

    protected $guarded = ['id'];
}
