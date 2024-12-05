<?php

namespace App\Domain\PUMK\MasterData\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class VerifikasiModels extends Model
{
    use SoftDeletes;
    use HasFactory;

    protected $table = "verifikasi_pumk";

    protected $fillable = [
        'assessment_pumk_id',
        'nama_file_verifikasi',
        'nomor_perjanjian',
        'tanggal_verifikasi',
        'upload_file',
        'status',
        'created_by',
        'updated_by',
        'created_at',
    ];
}
