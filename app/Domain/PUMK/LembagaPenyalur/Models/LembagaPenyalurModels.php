<?php

namespace App\Domain\PUMK\LembagaPenyalur\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class LembagaPenyalurModels extends Model
{
    use HasFactory;

    protected $table = "lembaga_penyaluran_pumk";

    protected $guarded = ['id'];
}
