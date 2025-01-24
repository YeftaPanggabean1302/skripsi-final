<?php

namespace App\Domain\PUMK\MasterData\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use OwenIt\Auditing\Auditable as AuditingAuditable;
use OwenIt\Auditing\Contracts\Auditable;

class KartuAngsuranJadwal extends Model implements Auditable
{
    use HasFactory;
    use SoftDeletes;
    use AuditingAuditable;

    protected $guarded = ['id'];

    protected $table = "jadwal_angsuran_pumk"; // Table name

    protected $casts = [
        'tanggal_bayar' => 'date', // Cast to Carbon instance
        'jatuh_tempo' => 'date',      // Cast to Carbon instance
    ];
}
