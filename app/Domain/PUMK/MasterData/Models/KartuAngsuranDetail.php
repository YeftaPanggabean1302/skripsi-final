<?php

namespace App\Domain\PUMK\MasterData\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class KartuAngsuranDetail extends Model
{
    use HasFactory;
    use SoftDeletes;    

    protected $guarded = ['id'];    

    // public function assessment()  {
    //     return $this->hasOne(Assessment::class, 'id', 'assessment_pumk_id');
    // }

    use HasFactory;

    protected $table = 'kartu_angsuran_details_pumk'; // Table name
    // protected $primaryKey = 'id_kartu_angsuran_details'; // Primary key column

    protected $fillable = [
        "id_kartu_angsuran",
        "angsuran_ke",
        "bulan",
        "pokok",
        "bunga",
        "nilai_angsuran_per_bulan",
        "jasa_admin_porsi_BUMN",
        "jasa_admin_porsi_BAV_PMVD",
        "total_bayar_ke_SMI",
        "sisa_pokok",
        "created_at",
        "updated_at",
        "deleted_at",
    ];
}
