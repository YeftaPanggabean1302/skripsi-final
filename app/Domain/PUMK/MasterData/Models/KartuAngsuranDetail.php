<?php

namespace App\Domain\PUMK\MasterData\Models;

use Carbon\Carbon;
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

    public function setDetailKartuAngsuran($jumlah_anggaran, $suku_bunga, $jangka_waktu, $tanggal_mulai_angsuran, $grace_period=0, $persentase_jasa_admin_porsi_BUMN=5, $persentase_jasa_admin_porsi_BAV_PMVD=95) {
        $_tanggal_mulai_angsuran = Carbon::parse($tanggal_mulai_angsuran);
        $suku_bunga_bulan = $suku_bunga / 12;
        $angsuran_per_bulan = ($this->pmt($suku_bunga_bulan, $jangka_waktu, $jumlah_anggaran));

        $tabel_detail_angsuran = [];
        $sisa_pokok = $jumlah_anggaran;

        // Add grace period logic
        for ($i=0; $i<$grace_period; $i++) {
            $tabel_detail_angsuran[] = [
                "id" => $i+1,
                "active" => true,
                "angsuran_ke" => "0",
                "bulan" => $_tanggal_mulai_angsuran->addMonths(1)->format('F Y'),
                "pokok" => "0",
                "bunga" => "0",
                "nilai_angsuran_per_bulan" => "0",
                "jasa_admin_porsi_BUMN" => "0",
                "jasa_admin_porsi_BAV_PMVD" => "0",
                "total_bayar_ke_SMI" => "0",
                "sisa_pokok" => $sisa_pokok,
            ];
        }

        // Calculate regular installments
        for ($i=1; $i<=$jangka_waktu; $i++) {
            $bunga = ($sisa_pokok * $suku_bunga_bulan);
            $pokok = ($angsuran_per_bulan - $bunga);
            $sisa_pokok -= $pokok;

            $tabel_detail_angsuran[] = [
                "id" => $i+$grace_period-1,
                "active" => true,
                "angsuran_ke" => $i,
                "bulan" => $_tanggal_mulai_angsuran->addMonths(1)->format('F Y'),
                "pokok" => round($pokok),
                "bunga" => round($bunga),
                "nilai_angsuran_per_bulan" => round($angsuran_per_bulan),
                "jasa_admin_porsi_BUMN" => round($bunga * ($persentase_jasa_admin_porsi_BUMN/100.0)),
                "jasa_admin_porsi_BAV_PMVD" => round($bunga * ($persentase_jasa_admin_porsi_BAV_PMVD/100.0)),
                "total_bayar_ke_SMI" => round($pokok + ($bunga * ($persentase_jasa_admin_porsi_BUMN/100.0))),
                "sisa_pokok" => round($sisa_pokok),
            ];
        }
        // dd(round($bunga * ($persentase_jasa_admin_porsi_BUMN/100.0)), $persentase_jasa_admin_porsi_BUMN/100.0, $persentase_jasa_admin_porsi_BAV_PMVD, $tabel_detail_angsuran);
        return $tabel_detail_angsuran;
    }

    private function pmt($suku_bunga_bulan, $jangka_waktu, $jumlah_anggaran) {
        return ($suku_bunga_bulan * $jumlah_anggaran) / (1 - pow(1 + $suku_bunga_bulan, -$jangka_waktu));
    }
}
