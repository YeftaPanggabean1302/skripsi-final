<?php

namespace App\Domain\PUMK\MasterData\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use OwenIt\Auditing\Auditable as AuditingAuditable;
use OwenIt\Auditing\Contracts\Auditable;

class KartuAngsuranDetail extends Model implements Auditable
{
    use HasFactory;
    use SoftDeletes;
    use AuditingAuditable;

    protected $guarded = ['id'];

    protected $table = 'kartu_angsuran_details_pumk'; // Table name

    public function kartuAngsuran() {
        return $this->belongsTo(KartuAngsuran::class, 'id_kartu_angsuran');
    }

    public function setDetailKartuAngsuran($jumlah_anggaran, $suku_bunga, $jangka_waktu) {
        $suku_bunga_bulan = $suku_bunga / 12;
        $angsuran_per_bulan = ($this->pmt($suku_bunga_bulan, $jangka_waktu, $jumlah_anggaran));

        $tabel_detail_angsuran = [];
        $sisa_pokok = $jumlah_anggaran;

        // Calculate regular installments
        for ($i=1; $i<=$jangka_waktu; $i++) {
            $bunga = ($sisa_pokok * $suku_bunga_bulan);
            $pokok = ($angsuran_per_bulan - $bunga);
            $sisa_pokok -= $pokok;

            $tabel_detail_angsuran[] = [
                "id" => $i-1,
                "active" => false,
                "angsuran_ke" => $i,
                "bulan" => $i,
                "pokok" => round($pokok),
                "bunga" => round($bunga),
                "nilai_angsuran_per_bulan" => round($angsuran_per_bulan),
                "jasa_admin_porsi_BUMN" => round($bunga * 0.05),
                "jasa_admin_porsi_BAV_PMVD" => round($bunga * 0.95),
                "total_bayar_ke_SMI" => round($pokok + ($bunga * 0.05)),
                "sisa_pokok" => round($sisa_pokok),
            ];
        }

        return $tabel_detail_angsuran;
    }

    private function pmt($suku_bunga_bulan, $jangka_waktu, $jumlah_anggaran) {
        return ($suku_bunga_bulan * $jumlah_anggaran) / (1 - pow(1 + $suku_bunga_bulan, -$jangka_waktu));
    }
}
