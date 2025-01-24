<?php

namespace App\Domain\PUMK\RekapPenyaluran\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class RekapPenyaluranModels extends Model
{
    use HasFactory;
    use SoftDeletes;

    protected $table = 'rekap_penyaluran_pumk';
    protected $guarded = ['id'];

}
