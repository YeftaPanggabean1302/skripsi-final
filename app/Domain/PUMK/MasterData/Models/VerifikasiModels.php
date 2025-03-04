<?php

namespace App\Domain\PUMK\MasterData\Models;

use App\Domain\IAM\Models\User;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use OwenIt\Auditing\Auditable as AuditingAuditable;
use OwenIt\Auditing\Contracts\Auditable;

class VerifikasiModels extends Model implements Auditable
{
    use SoftDeletes;
    use HasFactory;
    use AuditingAuditable;

    protected $table = "verifikasi_pumk";

    protected $fillable = [
        'assessment_pumk_id',
        'nama_file_verifikasi',
        'nomor_perjanjian',
        'tanggal_verifikasi',
        'upload_file',
        'upload_file_pendukung',
        'status',
        'created_by',
        'updated_by',
        'created_at',
    ];

    public function assessment()
    {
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
            ["label" => "Nama File Verifikasi", "key" => "nama_file_verifikasi"],
            ["label" => "Tahun Penyaluran", "key" => "tahun_penyaluran"],
            ["label" => "Nomor Perjanjian", "key" => "nomor_perjanjian"],
            ["label" => "Tanggal Verifikasi", "key" => "tanggal_verifikasi"],
            ["label" => "File Verifikasi", "key" => "upload_file"],
            ["label" => "File Verifikasi", "key" => "upload_file_pendukung"],
        ];

        return $labels;
    }
}
