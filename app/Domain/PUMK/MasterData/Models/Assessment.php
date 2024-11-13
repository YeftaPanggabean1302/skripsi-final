<?php

namespace App\Domain\PUMK\MasterData\Models;

use App\Domain\PUMK\LembagaPenyalur\Models\LembagaPenyalurDetailsModels;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Assessment extends Model
{
    use SoftDeletes;
    use HasFactory;

    protected $table = "assessment_pumk";

    protected $guarded = ['id'];

    public function lembaga_penyaluran_details_pumk() {
        return $this->hasOne(LembagaPenyalurDetailsModels::class, 'id', 'lembaga_penyaluran_details_pumk_id');
    }

}
