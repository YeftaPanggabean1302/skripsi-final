<?php

namespace App\Domain\PUMK\MasterData\Models;
use App\Domain\PUMK\MasterData\Models\SektorPenyalurModels;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use OwenIt\Auditing\Auditable as AuditingAuditable;
use OwenIt\Auditing\Contracts\Auditable;

class MitraBinaanDetailModels extends Model implements Auditable
{
    use HasFactory;
    use SoftDeletes;
    use AuditingAuditable;

    protected $table = 'mitra_binaan_details_pumk'; // Table name
    protected $primaryKey = 'id_mitra_binaan_details'; // Primary key column

    protected $fillable = [
        'nama_mitra_binaan',
        'nik',
        'alamat_mitra_binaan',
        'nomor_telepon',
        'jenis_usaha',
        'id_sektor_penyaluran',
        'jumlah_pembiayaan',
        'created_at',
        'updated_at',
        'deleted_at',
    ];

    // Relationship with MitraBinaanPumk
    public function mitraBinaanPumk()
    {
        return $this->hasOne(MitraBinaanModels::class, 'id_mitra_binaan', 'id_mitra_binaan_details');
    }
    public function sektorPenyaluran()
    {
        return $this->belongsTo(SektorPenyalurModels::class, 'id_sektor_penyaluran', 'id');
    }
}
