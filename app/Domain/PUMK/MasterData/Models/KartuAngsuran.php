<?php

namespace App\Domain\PUMK\MasterData\Models;

use App\Domain\PUMK\LembagaPenyalur\Models\LembagaPenyalurDetailsModels;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use OwenIt\Auditing\Auditable as AuditingAuditable;
use OwenIt\Auditing\Contracts\Auditable;

class KartuAngsuran extends Model  implements Auditable
{
    use HasFactory;
    use SoftDeletes;
    use AuditingAuditable;

    protected $guarded = ['id'];

    protected $table = 'kartu_angsuran_pumk';

    public function kartu_angsuran_details_pumk()  {

        return $this->hasMany(KartuAngsuranDetail::class, 'id_kartu_angsuran');

    }

    public function jadwal_kartu_angsuran_details_pumk()  {

        return $this->hasMany(KartuAngsuranJadwal::class, 'id_kartu_angsuran');

    }

    public function lembaga_penyaluran_details() {
        return $this->hasOne(LembagaPenyalurDetailsModels::class, 'id', 'id_lembaga_penyaluran_details_pumk');
    }

    protected static function boot()
    {
        parent::boot();

        static::deleting(function ($post) {
            $post->kartu_angsuran_details_pumk->each(function($details) {
                $details->delete();
            });
            $post->jadwal_kartu_angsuran_details_pumk->each(function($jadwal) {
                $jadwal->delete();
            });
        });
    }

}
