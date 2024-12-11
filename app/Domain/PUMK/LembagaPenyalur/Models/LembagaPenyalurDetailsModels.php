<?php

namespace App\Domain\PUMK\LembagaPenyalur\Models;

use App\Domain\PUMK\MasterData\Models\Assessment;
use App\Domain\PUMK\MasterData\Models\BastModels;
use App\Domain\PUMK\MasterData\Models\KartuAngsuran;
use App\Domain\PUMK\MasterData\Models\MitraBinaanModels;
use App\Domain\PUMK\MasterData\Models\SpmPumModels;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use OwenIt\Auditing\Auditable as AuditingAuditable;
use OwenIt\Auditing\Contracts\Auditable;

class LembagaPenyalurDetailsModels extends Model implements Auditable
{
    use SoftDeletes;
    use HasFactory;
    use AuditingAuditable;

    protected $table = "lembaga_penyaluran_details_pumk";

    protected $guarded = ['id'];

    public function lembaga_penyaluran_details_location()
    {
        return $this->hasMany(LembagaPenyalurDetailsLocationsModels::class, 'lembaga_penyaluran_details_pumk_id');
    }

    public function lembaga_penyaluran()
    {
        return $this->hasOne(LembagaPenyalurModels::class, 'id', 'lembaga_penyaluran_pumk_id');
    }

    public function assessment_pumk()
    {
        return $this->hasOne(Assessment::class, 'lembaga_penyaluran_details_pumk_id');
    }

    public function spm_pum()
    {
        // return $this->hasMany(SpmPumModels::class, 'assessment_pumk_id', 'id');
        return $this->hasMany(SpmPumModels::class, 'assessment_pumk_id','id');
    }

    public function kartu_angsuran()
    {
        return $this->hasOne(KartuAngsuran::class, 'id_lembaga_penyaluran_details_pumk', 'id');
    }

    public function mitra_binaan()
    {
        return $this->hasMany(MitraBinaanModels::class, 'id_lembaga_penyalur_details', 'id');
    }
}
