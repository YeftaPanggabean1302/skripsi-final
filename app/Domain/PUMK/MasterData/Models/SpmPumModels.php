<?php

namespace App\Domain\PUMK\MasterData\Models;

use App\Domain\IAM\Models\User;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use OwenIt\Auditing\Auditable as AuditingAuditable;
use OwenIt\Auditing\Contracts\Auditable;

class SpmPumModels extends Model implements Auditable
{
    use SoftDeletes;
    use HasFactory;
    use AuditingAuditable;

    protected $table = "spm_pum_pumk";

    protected $fillable = [
        'assessment_pumk_id',
        'status',
        'upload_file_invoice',
        'upload_file_kwitansi',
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
            ["label" => "Tahun Penyaluran", "key" => "tahun_penyaluran"],
            ["label" => "File Invoice", "key" => "upload_file_invoice"],
            ["label" => "File Kwitansi", "key" => "upload_file_kwitansi"],
        ];

        return $labels;
    }
}
