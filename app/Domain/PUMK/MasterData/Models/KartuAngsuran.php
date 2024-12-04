<?php

namespace App\Domain\PUMK\MasterData\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class KartuAngsuran extends Model
{
    use HasFactory;
    use SoftDeletes;    

    protected $guarded = ['id'];    

    // public function assessment()  {
    //     return $this->hasOne(Assessment::class, 'id', 'assessment_pumk_id');
    // }

    use HasFactory;

    protected $table = 'kartu_angsuran_pumk'; // Table name
    // protected $primaryKey = 'id_kartu_angsuran'; // Primary key column

    protected $fillable = [
    //    "id_kartu_angsuran",
       "id_lembaga_penyalur_details",
       "suku_bunga",
       "jangka_waktu_pembayaran",
       "grace_periode",
       "total_bayar_ke_SMI",
       "angsuran",
       "status",
       "created_at",
       "updated_at",
       "deleted_at",
    ];
}
