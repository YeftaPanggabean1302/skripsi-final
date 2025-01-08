<?php

namespace App\Domain\PUMK\LembagaPenyalur\Models;

use App\Domain\PUMK\KalkulatorEkonomi\KalkulatorModel;
use App\Domain\PUMK\MasterData\Models\MitraBinaanModels;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Facades\DB;
use OwenIt\Auditing\Auditable as AuditingAuditable;
use OwenIt\Auditing\Contracts\Auditable;

class LembagaPenyalurModels extends Model implements Auditable
{
    use SoftDeletes;
    use HasFactory;
    use AuditingAuditable;

    protected $table = "lembaga_penyaluran_pumk";

    protected $guarded = ['id'];

    public function lembaga_penyaluran_details()  {
        return $this->hasMany(LembagaPenyalurDetailsModels::class, 'lembaga_penyaluran_pumk_id');
    }

    public function kalkulator_ekonomi() {
        return $this->hasOne(KalkulatorModel::class, 'lembaga_penyaluran_pumk_id');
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

    public function detailLabels()
    {
        $labels = [
            ["label" => "Nama Lembaga Penyalur", "key" => "nama_lembaga_penyalur"],
            ["label" => "NPWP", "key" => "npwp"],
            ["label" => "NIB", "key" => "nib"],
            ["label" => "Alamat Lembaga Penyalur", "key" => "alamat_lembaga_penyalur"],
            ["label" => "Nama PIC", "key" => "nama_pic"],
            ["label" => "Nama Kontak PIC", "key" => "nomor_telepone"],
            ["label" => "Nama Akun Rekening", "key" => "nama_akun_rekening"],
            ["label" => "Nomor Rekening Lembaga", "key" => "nomor_rekening_bank"],
            ["label" => "Nama Bank", "key" => "nama_bank"],
            ["label" => "Deskripsi Singkat Lembaga Penyalur", "key" => "prihal"],
        ];

        return $labels;
    }

    public function getHistoryPenyaluran($tahunPenyaluran = null)
    {
        $query = $this->lembaga_penyaluran_details()->select(
            'lembaga_penyaluran_details_pumk.tahun_penyaluran',
            DB::raw('STRING_AGG(locations.province, \',\') as province'),
            DB::raw('STRING_AGG(locations.city, \',\') as city'),
            'lembaga_penyaluran_details_pumk.jumlah_anggaran_pumk as jumlah_anggaran'
        )
        // ->where("lembaga_penyaluran_pumk_id", $id)
        ->join('lembaga_penyaluran_details_pumk_locations', function ($join) {
            $join->on('lembaga_penyaluran_details_pumk.id', '=', 'lembaga_penyaluran_details_pumk_locations.lembaga_penyaluran_details_pumk_id')
                ->whereNull('lembaga_penyaluran_details_pumk_locations.deleted_at');
        })
        ->join('locations', 'lembaga_penyaluran_details_pumk_locations.locations_id', '=', 'locations.id')

        // Group by the tahun_penyaluran to aggregate the provinces and cities
        ->groupBy(
            'lembaga_penyaluran_details_pumk.tahun_penyaluran',
            'lembaga_penyaluran_details_pumk.jumlah_anggaran_pumk',
        )->orderBy('lembaga_penyaluran_details_pumk.tahun_penyaluran', 'DESC');

        if($tahunPenyaluran):
            $query->whereRaw('CAST([tahun_penyaluran] AS INT) <= ?', [$tahunPenyaluran]);
        endif;

        return $query->get();
    }
}
