<?php

namespace App\Domain\PUMK\MasterData\Models;

use App\Domain\IAM\Models\User;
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

    public function created_by_user() {
        return $this->belongsTo(User::class, 'created_by', 'id');
    }

    public function updated_by_user() {
        return $this->belongsTo(User::class, 'updated_by', 'id');
    }

    public function detailLabels()
    {
        $labels = [
            ["label" => "Nama File Assessment", "key" => "nama_file_assessment"],
            ["label" => "Nama File FPKK", "key" => "nama_file_fpkk"],
            ["label" => "Tahun Penyaluran", "key" => "tahun_penyaluran"],
            ["label" => "Nomor FPKK", "key" => "nomor_fpkk"],
            ["label" => "Nama Kegiatan", "key" => "nama_kegiatan"],
            ["label" => "Tanggal FPKK", "key" => "tanggal_fpkk"],
            ["label" => "Estimasi Biaya", "key" => "estimasi_biaya"],
            ["label" => "File FPKK", "key" => "upload_file"],
        ];

        return $labels;
    }
}
