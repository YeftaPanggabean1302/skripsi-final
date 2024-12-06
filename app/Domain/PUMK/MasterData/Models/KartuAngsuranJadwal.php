<?php

namespace App\Domain\PUMK\MasterData\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class KartuAngsuranJadwal extends Model
{
    use HasFactory;
    // use SoftDeletes;    

    protected $guarded = ['id'];    

    // public function assessment()  {
    //     return $this->hasOne(Assessment::class, 'id', 'assessment_pumk_id');
    // }

    use HasFactory;

    protected $table = "jadwal_angsuran_pumk"; // Table name
    // protected $primaryKey = 'id_jadwal_angsuran'; // Primary key column

    public $timestamp = false;

    protected $fillable = [
        'angsuran_ke',
        'bulan',
        'pokok',
        'nilai_angsuran_per_bulan',
        'jasa_admin_porsi_BUMN',
        'jasa_admin_porsi_BAV_PMVD',
        'total_bayar_ke_SMI',
        'sisa_pokok',
        'jatuh_tempo',
        'upload_bukti_bayar',
        'status',
        'tanggal_bayar',
        'created_at',
        'updated_at',
    ];
}
