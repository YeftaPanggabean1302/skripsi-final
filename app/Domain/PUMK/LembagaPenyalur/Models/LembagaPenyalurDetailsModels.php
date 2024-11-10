<?php

namespace App\Domain\PUMK\LembagaPenyalur\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class LembagaPenyalurDetailsModels extends Model
{
    use SoftDeletes;
    use HasFactory;

    protected $table = "lembaga_penyaluran_details_pumk";

    protected $guarded = ['id'];

    public function lembaga_penyaluran_details_location()  {

        return $this->hasMany(LembagaPenyalurDetailsLocationsModels::class, 'lembaga_penyaluran_details_pumk_id');

    }
}
