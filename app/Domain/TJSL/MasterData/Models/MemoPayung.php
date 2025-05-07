<?php

namespace App\Domain\TJSL\MasterData\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use OwenIt\Auditing\Auditable as AuditingAuditable;
use OwenIt\Auditing\Contracts\Auditable;

class MemoPayung extends Model
{
    use SoftDeletes;
    use HasFactory;
    // use AuditingAuditable;

    protected $table = "memo_payung_tjsl";
    protected $guarded = ['id'];
}
