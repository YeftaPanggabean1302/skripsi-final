<?php

namespace App\Domain\PUMK\LembagaPenyalur\Models;

use App\Domain\PUMK\KalkulatorEkonomi\KalkulatorModel;
use App\Domain\PUMK\MasterData\Models\MitraBinaanModels;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use OwenIt\Auditing\Auditable as AuditingAuditable;
use OwenIt\Auditing\Contracts\Auditable;

class LembagaPenyalurModels extends Model implements Auditable
{
    use SoftDeletes;
    use HasFactory;
    use AuditingAuditable;

    protected $table = "lembaga_penyaluran_pumk";

    protected $guarded = ['id'];

    public function lembaga_penyaluran_details()  {

        return $this->hasMany(LembagaPenyalurDetailsModels::class, 'lembaga_penyaluran_pumk_id');

    }

    public function kalkulator_ekonomi() {
        return $this->hasOne(KalkulatorModel::class, 'lembaga_penyaluran_pumk_id');
    }

    public function mitra_binaan() {
        return $this->hasMany(MitraBinaanModels::class, 'lembaga_penyaluran_pumk_id');
    }

    protected static function boot()
    {
        parent::boot();

        static::deleting(function ($post) {
            // Soft delete related comments
            $post->lembaga_penyaluran_details()->each(function ($lembaga) {

                // Deletes locations
                $lembaga->lembaga_penyaluran_details_location()->each(function ($locations) {
                    $locations->delete();
                });

                $lembaga->delete();
            });
        });
    }
}
