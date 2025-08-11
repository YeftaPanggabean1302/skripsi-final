<?php

namespace App\Domain\TJSL\MasterData\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class AnggaranDetailTjsl extends Model
{
    use HasFactory;
    use SoftDeletes;

    protected $table = 'anggaran_detail_tjsl';

    protected $guarded = ['id'];
}
