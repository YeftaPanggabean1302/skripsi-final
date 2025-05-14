<?php

namespace App\Domain\TJSL\MasterData\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class LembagaPenyalurPenerimaBantuanList extends Model
{
    use HasFactory;

    protected $table = 'lembaga_penyalur_penerima_bantuan_list_tjsl';
    protected $guarded = ['id'];
    protected $casts = [
        'bulan_penerima_bantuan' => 'date',
        'jumlah_anggaran_bantuan' => 'integer',
    ];
}
