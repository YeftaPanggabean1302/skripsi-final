<?php

namespace App\Domain\PUMK\LembagaPenyalur\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class LembagaPenyalurDetailsLocationsModels extends Model
{
    use HasFactory;

    protected $table = "lembaga_penyaluran_details_pumk_locations";

    protected $guarded = ['id'];
}
