<?php

namespace App\Domain\PUMK\LembagaPenyalur\Models;

use App\Domain\PUMK\MasterData\Models\Assessment;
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

    public function lembaga_penyaluran() {
        return $this->hasOne(LembagaPenyalurModels::class, 'id', 'lembaga_penyaluran_pumk_id');
    }

    public function assessment_pumk() {
        return $this->hasOne(Assessment::class, 'lembaga_penyaluran_details_pumk_id');
    }
    
}
