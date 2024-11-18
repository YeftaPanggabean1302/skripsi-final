<?php

namespace App\Domain\PUMK\MasterData\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class MitraBinaanModels extends Model
{
    use SoftDeletes;
    use HasFactory;

    protected $guarded = ['id'];

    protected $table = "mitra_binaan_pumk";

    public function assessment()  {
        return $this->hasOne(Assessment::class, 'id', 'assessment_pumk_id');
    }
}
