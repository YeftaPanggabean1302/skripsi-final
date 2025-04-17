<?php

namespace App\Domain\PUMK\MasterData\Models;

use Carbon\Carbon;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use OwenIt\Auditing\Auditable as AuditingAuditable;
use OwenIt\Auditing\Contracts\Auditable;

class KartuAngsuranJadwal extends Model implements Auditable
{
    use HasFactory;
    use SoftDeletes;
    use AuditingAuditable;

    protected $guarded = ['id'];

    protected $table = "jadwal_angsuran_pumk"; // Table name

    protected $casts = [
        'tanggal_bayar' => 'date', // Cast to Carbon instance
        'jatuh_tempo' => 'date',      // Cast to Carbon instance
    ];

    public function kartuAngsuran() {
        return $this->belongsTo(KartuAngsuran::class, 'id_kartu_angsuran');
    }

    public function setJadwalKartuAngsuran($tabel_detail_angsuran, $periode_angsuran, $tanggal_mulai_angsuran, $grace_period=0) {
        $tabel_jadwal_angsuran = [];
        $_tanggal_mulai_angsuran = Carbon::parse($tanggal_mulai_angsuran);
        // $detail_angsuran = $this->kartuAngsuran->detailAngsuran;
        // $tabel_detail_angsuran = $detail_angsuran->setDetailKartuAngsuran($this->kartuAngsuran->jumlah_anggaran, $this->kartuAngsuran->suku_bunga, $this->kartuAngsuran->jangka_waktu);

        $grouped_data = [];
        $current_group = [];
        $current_index = 0;
        if($grace_period > 0){
            $_tanggal_mulai_angsuran->addMonths($grace_period)->format('Y-m-d');
        }

        foreach ($tabel_detail_angsuran as $key => $detail) {
            if($grace_period > 0){
                if($key >= $grace_period){
                    $current_group[] = $detail;
                    $current_index++;

                    if ($current_index % $periode_angsuran == 0) {
                        $grouped_data[] = $current_group;
                        $current_group = [];
                    }
                }
            } else {
                $current_group[] = $detail;
                $current_index++;

                if ($current_index % $periode_angsuran == 0) {
                    $grouped_data[] = $current_group;
                    $current_group = [];
                }
            }
        }

        // Add any remaining items in the current group
        if (!empty($current_group)) {
            $grouped_data[] = $current_group;
        }

        foreach ($grouped_data as $key1 => $group) {
            $bulan = [];
            $pokok = 0;
            $bunga = 0;

            $nilai_angsuran_per_bulan = 0;
            $jasa_admin_porsi_BUMN = 0;
            $jasa_admin_porsi_BAV_PMVD = 0;
            $total_bayar_ke_SMI = 0;
            $sisa_pokok = 0;

            foreach ($group as $key2 => $item) {
                $bulan = $item['bulan'];
                $pokok += $item['pokok'];
                $bunga += $item['bunga'];
                $nilai_angsuran_per_bulan += $item['nilai_angsuran_per_bulan'];
                $jasa_admin_porsi_BUMN += $item['jasa_admin_porsi_BUMN'];
                $jasa_admin_porsi_BAV_PMVD += $item['jasa_admin_porsi_BAV_PMVD'];
                $total_bayar_ke_SMI += $item['total_bayar_ke_SMI'];
                $sisa_pokok = abs($item['sisa_pokok']);
            }

            $tabel_jadwal_angsuran[] = [
                "id" => $key1,
                "active" => true,
                'angsuran_ke' => $key1 + 1,
                'bulan' => $bulan,
                'pokok' => $pokok,
                'bunga' => $bunga,
                'nilai_angsuran_per_bulan' => $nilai_angsuran_per_bulan,
                'jasa_admin_porsi_BUMN' => $jasa_admin_porsi_BUMN,
                'jasa_admin_porsi_BAV_PMVD' => $jasa_admin_porsi_BAV_PMVD,
                'total_bayar_ke_SMI' => $total_bayar_ke_SMI,
                'sisa_pokok' => $sisa_pokok,
                "jatuh_tempo" => $_tanggal_mulai_angsuran->addMonths($periode_angsuran)->format('Y-m-d'),
            ];
        }

        return $tabel_jadwal_angsuran;
    }

    public function setStatusJadwalAngsuran(){
        $now = Carbon::now();
        $daysDifference = $now->diffInWeekdays($this->jatuh_tempo);

        if(!$this->upload_bukti_bayar){
            if($now->startOfDay()->lte($this->jatuh_tempo->startOfDay()) && $daysDifference >= 0){
                $this->update([
                    "status" => "belum jatuh tempo"
                ]);
            } else {
                $this->update([
                    "status" => "jatuh tempo"
                ]);
            }
        }
    }
}
