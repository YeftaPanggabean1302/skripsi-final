<?php

namespace App\Domain\PUMK\MasterData\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class PKSModels extends Model
{
    use SoftDeletes;
    use HasFactory;

    protected $guarded = ['id'];

    protected $table = "perjanjian_kerjasama_pumk";

    public function assessment()  {
        return $this->hasOne(Assessment::class, 'id', 'assessment_pumk_id');
    }
}
