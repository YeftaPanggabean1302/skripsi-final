<?php

namespace App\Domain\PUMK\MasterData\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use OwenIt\Auditing\Auditable as AuditingAuditable;
use OwenIt\Auditing\Contracts\Auditable;

class FpkkModels extends Model implements Auditable
{
    use SoftDeletes;
    use HasFactory;
    use AuditingAuditable;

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

    public function assessment()  {
        return $this->hasOne(Assessment::class, 'id', 'assessment_pumk_id');
    }

}
