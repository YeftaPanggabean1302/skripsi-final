<?php

namespace App\Domain\PUMK\MasterData\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class SektorPenyalurModels extends Model
{    
    use SoftDeletes;
    use HasFactory;
    protected $table = "sektor_penyaluran_pumk";

    // protected $fillable = [
    //     'assessment_pumk_id',
    //     'status',
    //     'upload_file_invoice',
    //     'upload_file_kwitansi',
    //     'created_by',
    //     'updated_by',
    //     'created_at',
    // ];
}
