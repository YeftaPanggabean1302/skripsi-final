<?php

namespace App\Domain\PUMK\MasterData\Models;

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
}
