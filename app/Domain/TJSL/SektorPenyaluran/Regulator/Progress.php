<?php

namespace App\Domain\TJSL\SektorPenyaluran\Regulator;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Progress extends Model
{
    use HasFactory;

    protected $table = 'sektor_penyaluran_regulator_progress_bar_tjsl';

    protected $guarded = ['id'];
}
