<?php

namespace App\Domain\PUMK\MasterData\Models;

use App\Domain\PUMK\LembagaPenyalur\Models\LembagaPenyalurDetailsModels;
use App\Domain\PUMK\LembagaPenyalur\Models\LembagaPenyalurModels;
use App\Domain\PUMK\LembagaPenyalur\Models\LembagaPenyalurDetailsLocationsModels;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use OwenIt\Auditing\Auditable as AuditingAuditable;
use OwenIt\Auditing\Contracts\Auditable;

class MitraBinaanModels extends Model implements Auditable
{
    use SoftDeletes;
    use HasFactory;
    use AuditingAuditable;

    protected $guarded = ['id'];

    // public function assessment()  {
    //     return $this->hasOne(Assessment::class, 'id', 'assessment_pumk_id');
    // }

    use HasFactory;

    protected $table = 'mitra_binaan_pumk'; // Table name
    protected $primaryKey = 'id_mitra_binaan'; // Primary key column

    protected $fillable = [
        'id_lembaga_penyalur_details',
        'id_mitra_binaan_details',
        'status',
        'created_at',
        'updated_at',
        'deleted_at',
    ];

    // Relationship with MitraBinaanDetailsPumk
    public function mitraBinaanDetails()
    {
        // return $this->belongsTo(MitraBinaanDetailModels::class, 'id_mitra_binaan', 'id_mitra_binaan_details');
        return $this->hasMany(MitraBinaanDetailModels::class, 'id_mitra_binaan_details', 'id_mitra_binaan');
    }

    // public function lembagaPenyalurDetails()
    // {
    //     return $this->belongsTo(
    //         LembagaPenyalurDetailsModels::class, // Related model
    //         'id_lembaga_penyalur_details', // Foreign key in this table
    //         'id' // Primary key in the related table
    //     );
    // }
    public function lembagaPenyalurDetails()
    {
        return $this->belongsTo(LembagaPenyalurDetailsModels::class, 'id_lembaga_penyalur_details', 'id');
    }

    public function lembagaPenyalur()
    {
        return $this->belongsTo(LembagaPenyalurModels::class, 'id_lembaga_penyalur_details', 'id');
    }

    public function lembagaPenyaluranLocations()
    {
        return $this->belongsToMany(LembagaPenyalurDetailsLocationsModels::class,
            'lembaga_penyaluran_details_pumk_locations',
            'id_lembaga_penyalur_details', // Foreign key on pivot table for the `MitraBinaanModels`
            'id_location' // Foreign key on pivot table for `LembagaPenyalurLocationModels`
        )->as('location')->withPivot('wilayah_penyaluran'); // Optionally, add any fields from the pivot table that you need
    }


}
