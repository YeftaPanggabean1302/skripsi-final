<?php

namespace App\Domain\PUMK\MasterData\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class FpkkModels extends Model
{
    use SoftDeletes;
    use HasFactory;

    protected $table = "fpkk_pumk";

    protected $fillable = [
        'assessment_pumk_id',
        'nama_file_fpkk',
        // 'tahun_penyaluran',
        'nomor_fpkk',
        'nama_kegiatan',
        'tanggal_fpkk',
        'estimasi_biaya',
        'waktu_pelaksanaan',
        'upload_file',
        'status',
        'created_by',
        'updated_by',
        'created_at',
    ];
    
}
