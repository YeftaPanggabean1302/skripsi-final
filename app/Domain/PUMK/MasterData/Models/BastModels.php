<?php

namespace App\Domain\PUMK\MasterData\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class BastModels extends Model
{
    use SoftDeletes;
    use HasFactory;

    protected $table = "bast_pumk";

    
    protected $fillable = [
        'assessment_pumk_id',
        'nama_file_bast',
        "pihak_pertama",
        "pihak_kedua",
        "jumlah_anggaran_pumk",
        'upload_file',
        'status',
        'created_by',
        'updated_by',
        'created_at',
    ];
}
