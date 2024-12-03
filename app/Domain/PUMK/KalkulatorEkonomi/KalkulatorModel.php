<?php

namespace App\Domain\PUMK\KalkulatorEkonomi;

use App\Domain\PUMK\LembagaPenyalur\Models\LembagaPenyalurModels;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use OwenIt\Auditing\Auditable as AuditingAuditable;
use OwenIt\Auditing\Contracts\Auditable;

class KalkulatorModel extends Model implements Auditable
{
    use SoftDeletes;
    use HasFactory;
    use AuditingAuditable;

    protected $table = "kalkulator_ekonomi_pumk";

    protected $guarded = ['id'];

    public function lembaga_penyaluran() {
        return $this->hasOne(LembagaPenyalurModels::class, 'id', 'lembaga_penyaluran_pumk_id');
    }


}
