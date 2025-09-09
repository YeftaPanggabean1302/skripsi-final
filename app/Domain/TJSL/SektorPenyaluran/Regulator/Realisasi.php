<?php

namespace App\Domain\TJSL\SektorPenyaluran\Regulator;

use App\Domain\TJSL\MasterData\Models\Stakeholder;
use App\Domain\TJSL\MasterData\Models\Tema;
use App\Domain\TJSL\MasterData\Models\Wilayah;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Realisasi extends Model
{
    use HasFactory;

    protected $table = 'sektor_penyaluran_regulator_donut_and_barchart_tjsl';

    protected $guarded = ['id'];

    public function stakeholder()
    {
        return $this->hasOne(Stakeholder::class, 'stakeholder_id');
    }

    public function wilayah()
    {
        return $this->hasOne(Wilayah::class, 'wilayah_id');
    }

    public function tema()
    {
        return $this->hasOne(Tema::class, 'tema_id');
    }
}
