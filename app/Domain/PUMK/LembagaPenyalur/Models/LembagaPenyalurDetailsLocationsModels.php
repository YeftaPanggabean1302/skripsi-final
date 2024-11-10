<?php

namespace App\Domain\PUMK\LembagaPenyalur\Models;

use App\Domain\MasterData\Models\Location;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class LembagaPenyalurDetailsLocationsModels extends Model
{
    use SoftDeletes;
    use HasFactory;

    protected $table = "lembaga_penyaluran_details_pumk_locations";

    protected $guarded = ['id'];

    public function locations() {

        return $this->hasOne(Location::class, 'id', 'locations_id');

    }
}
