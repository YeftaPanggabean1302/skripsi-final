<?php

namespace App\Domain\PUMK\MasterData\Models;

use App\Domain\PUMK\LembagaPenyalur\Models\LembagaPenyalurDetailsModels;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use OwenIt\Auditing\Auditable as AuditingAuditable;
use OwenIt\Auditing\Contracts\Auditable;

class KartuAngsuran extends Model  implements Auditable
{
    use HasFactory;
    use SoftDeletes;
    use AuditingAuditable;

    protected $guarded = ['id'];

    protected $table = 'kartu_angsuran_pumk';

    public function kartu_angsuran_details_pumk()  {

        return $this->hasMany(KartuAngsuranDetail::class, 'id_kartu_angsuran');

    }

    public function jadwal_kartu_angsuran_details_pumk()  {

        return $this->hasMany(KartuAngsuranJadwal::class, 'id_kartu_angsuran');

    }

    public function lembaga_penyaluran_details() {
        return $this->hasOne(LembagaPenyalurDetailsModels::class, 'id', 'id_lembaga_penyaluran_details_pumk');
    }

    protected static function boot()
    {
        parent::boot();

        static::deleting(function ($post) {
            $post->kartu_angsuran_details_pumk->each(function($details) {
                $details->delete();
            });
            $post->jadwal_kartu_angsuran_details_pumk->each(function($jadwal) {
                $jadwal->delete();
            });
        });
    }

    public function kartuAngsuranLabels()
    {
        $labels = [
            [
                'label' => "Tahun Penyaluran",
                'key' => "tahun_penyaluran",
            ],
            [
                'label' => "Nama Lembaga Penyalur",
                'key' => "nama_lembaga_penyalur",
            ],
            [
                'label' => "Suku Bunga",
                'key' => "suku_bunga",
            ],
            [
                'label' => "Jumlah Anggaran PUMK",
                'key' => "jumlah_anggaran_pumk",
            ],
            [
                'key' => "persentase_jasa_admin_porsi_BUMN_formated",
                'label' => "Persentase Jasa Admin PT SMI",
            ],
            [
                'key' => "persentase_jasa_admin_porsi_BAV_PMVD_formated",
                'label' => "Persentase Jasa Admin Penyalur",
            ],
            [
                'label' => "Jangka Waktu Pembayaran",
                'key' => "jangka_waktu_pembayaran",
            ],
            [
                'label' => "Periode Pembayaran Angsuran",
                'key' => "pembayaran_angsuran",
            ],
            [
                'label' => "Grace Period Penyaluran",
                'key' => "grace_periode",
            ],
            [
                'label' => "Total Pembayaran ke SMI",
                'key' => "total_bayar_ke_SMI_formated",
            ],
        ];

        return $labels;
    }

    public function detailKartuAngsuranLabels()
    {
        $labels = [
            [
                'label' => "Angsuran",
                'key' => "angsuran_ke",
            ],
            [
                'label' => "Bulan",
                'key' => "bulan",
            ],
            [
                'label' => "Pokok",
                'key' => "pokok",
            ],
            [
                'label' => "Bunga",
                'key' => "bunga",
            ],
            [
                'label' => "Nilai Angsuran",
                'key' => "nilai_angsuran_per_bulan",
            ],
            [
                'label' => "Jasa Admin PT SMI",
                'key' => "jasa_admin_porsi_BUMN",
            ],
            [
                'label' => "Jasa Admin Penyalur",
                'key' => "jasa_admin_porsi_BAV_PMVD",
            ],
            [
                'label' => "Nilai Pembayaran",
                'key' => "total_bayar_ke_SMI",
            ],
            [
                'label' => "Sisa Pokok",
                'key' => "sisa_pokok",
            ],
        ];

        return $labels;
    }

    public function jadwalKartuAngsuranLabels()
    {
        $labels = [
            [ 'label' => "Angsuran", 'key' => "angsuran_ke" ],
            [ 'label' => "Bulan", 'key' => "bulan" ],
            [ 'label' => "Pokok", 'key' => "pokok" ],
            [ 'label' => "Bunga", 'key' => "bunga" ],
            [ 'label' => "Nilai Angsuran", 'key' => "nilai_angsuran_per_bulan" ],
            [ 'label' => "Jasa Admin PT. SMI", 'key' => "jasa_admin_porsi_BUMN" ],
            [ 'label' => "Jasa Admin Penyalur", 'key' => "jasa_admin_porsi_BAV_PMVD" ],
            [ 'label' => "Nilai Pembayaran", 'key' => "total_bayar_ke_SMI" ],
            [ 'label' => "Sisa Pokok ", 'key' => "sisa_pokok" ],
            [ 'label' => "Jatuh Tempo ", 'key' => "jatuh_tempo" ],
            [ 'label' => "Status ", 'key' => "status" ],
        ];

        return $labels;
    }
}
