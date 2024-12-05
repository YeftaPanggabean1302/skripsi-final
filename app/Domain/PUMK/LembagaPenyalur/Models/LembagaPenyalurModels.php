<?php

namespace App\Domain\PUMK\LembagaPenyalur\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class LembagaPenyalurModels extends Model
{
    use SoftDeletes;
    use HasFactory;

    protected $table = "lembaga_penyaluran_pumk";

    protected $guarded = ['id'];

    public function lembaga_penyaluran_details()  {

        return $this->hasMany(LembagaPenyalurDetailsModels::class, 'lembaga_penyaluran_pumk_id');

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
