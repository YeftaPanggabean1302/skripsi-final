<?php

namespace App\Domain\PUMK\LembagaPenyalur\Models;

use App\Domain\PUMK\MasterData\Models\Assessment;
use App\Domain\PUMK\MasterData\Models\BastModels;
use App\Domain\PUMK\MasterData\Models\Covenant;
use App\Domain\PUMK\MasterData\Models\KartuAngsuran;
use App\Domain\PUMK\MasterData\Models\MitraBinaanModels;
use App\Domain\PUMK\MasterData\Models\SpmPumModels;
use App\Domain\PUMK\RekapPenyaluran\Models\RekapPenyaluranModels;
use Carbon\Carbon;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use OwenIt\Auditing\Auditable as AuditingAuditable;
use OwenIt\Auditing\Contracts\Auditable;

class LembagaPenyalurDetailsModels extends Model implements Auditable
{
    use SoftDeletes;
    use HasFactory;
    use AuditingAuditable;

    protected $table = "lembaga_penyaluran_details_pumk";

    protected $guarded = ['id'];

    public function lembaga_penyaluran_details_location()
    {
        return $this->hasMany(LembagaPenyalurDetailsLocationsModels::class, 'lembaga_penyaluran_details_pumk_id');
    }

    public function lembaga_penyaluran()
    {
        return $this->hasOne(LembagaPenyalurModels::class, 'id', 'lembaga_penyaluran_pumk_id');
    }

    public function assessment_pumk()
    {
        return $this->hasOne(Assessment::class, 'lembaga_penyaluran_details_pumk_id');
    }

    public function spm_pum()
    {
        // return $this->hasMany(SpmPumModels::class, 'assessment_pumk_id', 'id');
        return $this->hasMany(SpmPumModels::class, 'assessment_pumk_id','id');
    }

    public function kartu_angsuran()
    {
        return $this->hasOne(KartuAngsuran::class, 'id_lembaga_penyaluran_details_pumk', 'id');
    }

    public function mitra_binaan()
    {
        return $this->hasMany(MitraBinaanModels::class, 'id_lembaga_penyalur_details', 'id');
    }

    public function rekap_penyaluran()
    {
        return $this->hasOne(RekapPenyaluranModels::class, 'id_lembaga_penyaluran_details_pumk', 'id');
    }

    public function covenant()
    {
        return $this->hasOne(Covenant::class, 'lembaga_penyaluran_details_pumk_id', 'id');
    }

    public function getStepProgressDokumentasiPenyaluran()
    {
        $assessment = $this->assessment_pumk;
        $memoPenyaluran = $this->assessment_pumk?->memo_penyaluran;
        $pks = $this->assessment_pumk?->pks;
        $verifikasi = $this->assessment_pumk?->verifikasi;
        $fpkk = $this->assessment_pumk?->fpkk;
        $spmPum = $this->assessment_pumk?->spm_pum;

        // set data for progress bar
        $assessmentData = [
            'label' => 'Assessment',
            'completed' => $assessment ? (($assessment->status == 'selesai') ? true : false) : false,
            'drafted' => $assessment ? (($assessment->status == 'draft') ? true : false) : false,
            'active' => $assessment ? (($assessment->status == 'selesai') ? false : true) : true,
            'id' => $assessment->id ?? 0,
            'download_url' => "/pumk/assessment/download/".($assessment->id ?? 0),
            'percentage' => 16
        ];

        $memoPenyaluranData =  [
            'label' => 'Memo Penyaluran',
            'completed' => $memoPenyaluran ? (($memoPenyaluran->status == 'selesai') ? true : false) : false,
            'drafted' => $memoPenyaluran ? (($memoPenyaluran->status == 'draft') ? true : false) : false,
            'active' => $memoPenyaluran ? (($memoPenyaluran->status == 'selesai') ? false : true) : true,
            'id' => $memoPenyaluran->id ?? 0,
            'download_url' => "/pumk/memo-penyalur/download/".($memoPenyaluran->id ?? 0),
            'percentage' => 20
        ];

        $pksData =  [
            'label' => 'PKS',
            'completed' => $pks ? (($pks->status == 'selesai') ? true : false) : false,
            'drafted' => $pks ? (($pks->status == 'draft') ? true : false) : false,
            'active' => $pks ? (($pks->status == 'selesai') ? false : true) : true,
            'id' => $pks->id ?? 0,
            'download_url' => "/pumk/pks/download/".($pks->id ?? 0),
            'percentage' => 13
        ];

        $verifikasiData =  [
            'label' => 'Verifikasi',
            'completed' => $verifikasi ? (($verifikasi->status == 'selesai') ? true : false) : false,
            'drafted' => $verifikasi ? (($verifikasi->status == 'draft') ? true : false) : false,
            'active' => $verifikasi ? (($verifikasi->status == 'selesai') ? false : true) : true,
            'id' => $verifikasi->id ?? 0,
            'download_url' => "/pumk/verifikasi/download/".($verifikasi->id ?? 0),
            'percentage' => 25
        ];

        $fpkkData =  [
            'label' => 'FPKK',
            'completed' => $fpkk ? (($fpkk->status == 'selesai') ? true : false) : false,
            'drafted' => $fpkk ? (($fpkk->status == 'draft') ? true : false) : false,
            'active' => $fpkk ? (($fpkk->status == 'selesai') ? false : true) : true,
            'id' => $fpkk->id ?? 0,
            'download_url' => "/pumk/fpkk/download/".($fpkk->id ?? 0),
            'percentage' => 13
        ];

        $spmPumData =  [
            'label' => 'SPM/PUM',
            'completed' => $spmPum ? (($spmPum->status == 'selesai') ? true : false) : false,
            'drafted' => $spmPum ? (($spmPum->status == 'draft') ? true : false) : false,
            'active' => $spmPum ? (($spmPum->status == 'selesai') ? false : true) : true,
            'id' => $spmPum->id ?? 0,
            'download_url' => "/pumk/spm-pum/download/".($spmPum->id ?? 0),
            'percentage' => 13
        ];

        $steps = [
            'assessment' => $assessmentData,
            'memo_penyaluran' => $memoPenyaluranData,
            'pks' => $pksData,
            'verifikasi' => $verifikasiData,
            'fpkk' => $fpkkData,
            'spm_pum' => $spmPumData,
        ];

        return $steps;
    }

    public function getUpdateTerakhir()
    {
        $dokumenPenyaluranData = collect([$this->assessment_pumk, $this->assessment_pumk?->memo_penyaluran, $this->assessment_pumk?->pks, $this->assessment_pumk?->verifikasi, $this->assessment_pumk?->fpkk, $this->assessment_pumk?->spm_pum]);
        $updateTerakhir = $dokumenPenyaluranData->max("updated_at");
        return $updateTerakhir;
    }

    public function getUpdateTerakhirBy()
    {
        $dokumenPenyaluranData = collect([$this->assessment_pumk, $this->assessment_pumk?->memo_penyaluran, $this->assessment_pumk?->pks, $this->assessment_pumk?->verifikasi, $this->assessment_pumk?->fpkk, $this->assessment_pumk?->spm_pum]);
        $updateTerakhir = $dokumenPenyaluranData->max("updated_at");
        $updateTerakhirByRecord = $dokumenPenyaluranData->firstWhere('updated_at', $updateTerakhir);
        $updateTerakhirBy = $updateTerakhirByRecord?->updated_by_user?->name;
        return $updateTerakhirBy;
    }

    public function getTanggalMulai()
    {
        $dokumenPenyaluranData = collect([$this->assessment_pumk, $this->assessment_pumk?->memo_penyaluran, $this->assessment_pumk?->pks, $this->assessment_pumk?->verifikasi, $this->assessment_pumk?->fpkk, $this->assessment_pumk?->spm_pum]);
        $tanggalMulai = $dokumenPenyaluranData->min("created_at");
        return $tanggalMulai;
    }

    public function getTanggalMulaiBy()
    {
        $dokumenPenyaluranData = collect([$this->assessment_pumk, $this->assessment_pumk?->memo_penyaluran, $this->assessment_pumk?->pks, $this->assessment_pumk?->verifikasi, $this->assessment_pumk?->fpkk, $this->assessment_pumk?->spm_pum]);
        $tanggalMulai = $dokumenPenyaluranData->min("created_at");
        $tanggalMulaiByRecord = $dokumenPenyaluranData->firstWhere('created_at', $tanggalMulai);
        $tanggalMulaiBy = $tanggalMulaiByRecord?->created_by_user?->name;
        return $tanggalMulaiBy;
    }

    public function getStatusTerkini($steps = null)
    {
        if(!$steps){
            $steps = $this->getStepProgressDokumentasiPenyaluran();
        }

        $statusTerkini = "-";
        $isActive = false;
        foreach ($steps as &$step) {
            if ($step['active'] && !$isActive) {
                $isActive = true;
                if ($step['drafted']) {
                    $statusTerkini = "Draft " . $step['label'];
                }
            }

            if ($step['completed']) {
                $statusTerkini = $step['label'];

                if ($step['label'] === 'SPM/PUM') {
                    $statusTerkini = "Selesai";
                }
            }
        }
        unset($step);

        return $statusTerkini;
    }

    public function getTahapanSelanjutnya($steps = null)
    {
        if(!$steps){
            $steps = $this->getStepProgressDokumentasiPenyaluran();
        }

        $tahapanSelanjutnya = "-";
        $isActive = false;
        foreach($steps as $key => &$step):
            if ($step['active']):
                if ($isActive):
                    $step['active'] = false;
                else:
                    $isActive = true;
                    $tahapanSelanjutnya = $step['label'];
                endif;
            endif;
        endforeach;
        unset($step);

        return $tahapanSelanjutnya;
    }

    //Functions Rekap Penyaluran
    public function getProgressDokumentasiPenyaluran()
    {
        $steps = $this->getStepProgressDokumentasiPenyaluran();

        // $tahapanTerkini = $this->getTahapanSelanjutnya($steps);
        // $statusTerkini = $this->getStatusTerkini($steps);

        $isActive = false;
        foreach($steps as $key => &$step):
            if ($step['active']):
                if ($isActive):
                    $step['active'] = false;
                else:
                    $isActive = true;
                endif;
            endif;
        endforeach;
        unset($step);

        // set percentage data
        $completedDokumen = collect(array_filter($steps, function ($item) {
            return $item['completed'];
        }));
        $completedDokumen = $completedDokumen->sum('percentage');

        $percentage = round(($completedDokumen / 100) * 100);

        $tanggalMulai = $this->rekap_penyaluran->tanggal_mulai;
        $tanggalMulaiBy = $this->rekap_penyaluran->tanggal_mulai_by;
        $updateTerakhir = $this->rekap_penyaluran->update_terakhir;
        $updateTerakhirBy = $this->rekap_penyaluran->update_terakhir_by;
        $statusTerkini = $this->rekap_penyaluran?->status_terkini ?? '-';
        $tahapanSelanjutnya = $this->rekap_penyaluran?->tahapan_selanjutnya ?? '-';

        $data = [
            'percentage' => $percentage,
            'steps' => $steps,
            'updateTerakhir' => $updateTerakhir ? Carbon::parse($updateTerakhir)->toDateString() : null,
            'updateTerakhirBy' => $updateTerakhirBy ?? "",
            'tanggalMulai' => $tanggalMulai ? Carbon::parse($tanggalMulai)->toDateString() : null,
            'tanggalMulaiBy' => $tanggalMulaiBy ?? "",
            'tahapanTerkini' => $tahapanSelanjutnya,
            'statusTerkini' => $statusTerkini,
        ];
        return $data;
    }

    public function getDetailDokumenPenyaluran($type)
    {
        $labels = [];
        $detailData = null;
        $toCurrencyColumn = [];
        $dateFormatColumn = [];
        if($type == "assessment"):
            $labels = $this->assessment_pumk->detailLabels();
            $detailData = $this->assessment_pumk;
            $toCurrencyColumn = ['jumlah_anggaran'];
            $dateFormatColumn = ['tanggal_assessment'];
        elseif($type == "memo_penyaluran"):
            $labels = $this->assessment_pumk->memo_penyaluran->detailLabels();
            $detailData = $this->assessment_pumk->memo_penyaluran;
            $detailData->nama_file_assessment = $this->assessment_pumk->nama_file_assessment;
            $detailData->tahun_penyaluran = $this->assessment_pumk->tahun_penyaluran;
            $dateFormatColumn = ['tanggal_memo'];
        elseif($type == "pks"):
            $labels = $this->assessment_pumk->pks->detailLabels();
            $detailData = $this->assessment_pumk->pks;
            $detailData->nama_lembaga_penyalur = $this->lembaga_penyaluran->nama_lembaga_penyalur;
            $detailData->nama_file_assessment = $this->assessment_pumk->nama_file_assessment;
            $detailData->tahun_penyaluran = $this->assessment_pumk->tahun_penyaluran;
            $dateFormatColumn = ['tanggal_pks'];
        elseif($type == "verifikasi"):
            $labels = $this->assessment_pumk->verifikasi->detailLabels();
            $detailData = $this->assessment_pumk->verifikasi;
            $detailData->nama_file_assessment = $this->assessment_pumk->nama_file_assessment;
            $detailData->tahun_penyaluran = $this->assessment_pumk->tahun_penyaluran;
            $dateFormatColumn = ['tanggal_verifikasi'];
        elseif($type == "fpkk"):
            $labels = $this->assessment_pumk->fpkk->detailLabels();
            $detailData = $this->assessment_pumk->fpkk;
            $detailData->nama_file_assessment = $this->assessment_pumk->nama_file_assessment;
            $detailData->tahun_penyaluran = $this->assessment_pumk->tahun_penyaluran;
            $toCurrencyColumn = ['estimasi_biaya'];
            $dateFormatColumn = ['tanggal_fpkk'];
        elseif($type == "spm_pum"):
            $labels = $this->assessment_pumk->spm_pum->detailLabels();
            $detailData = $this->assessment_pumk->spm_pum;
            $detailData->nama_file_assessment = $this->assessment_pumk->nama_file_assessment;
            $detailData->tahun_penyaluran = $this->assessment_pumk->tahun_penyaluran;
        endif;

        $data = [
            'labels' => $labels,
            'detailData' => $detailData,
            'toCurrencyColumn' => $toCurrencyColumn,
            'dateFormatColumn' => $dateFormatColumn,
        ];

        return $data;
    }

    public function getDetailLembagaPenyalur()
    {
        $lembagaPenyalurLabels = $this->lembaga_penyaluran->detailLabels();
        $lembagaPenyalurData = $this->lembaga_penyaluran;
        $historyPenyaluran = $this->lembaga_penyaluran->getHistoryPenyaluran($this->tahun_penyaluran);
        $data = [
            'lembagaPenyalurLabels' => $lembagaPenyalurLabels,
            'lembagaPenyalurData' => $lembagaPenyalurData,
            'historyPenyaluran' => $historyPenyaluran,
        ];
        return $data;
    }

    public function getPerhitunganAngsuran()
    {
        $perhitunganLabels = [
            ["label" => "Tahun Penyaluran", "key" => "tahun_penyaluran"],
            ["label" => "Suku Bunga", "key" => "suku_bunga"],
            ["label" => "Jumlah Pinjaman PUMK", "key" => "jumlah_anggaran_pumk"],
            ["label" => "Janga Waktu (Bulan)", "key" => "jangka_waktu_pembayaran"],
        ];

        $perhitunganData = [
            "tahun_penyaluran" => $this->tahun_penyaluran,
            "suku_bunga" => ($this->kartu_angsuran ? (($this->kartu_angsuran->suku_bunga??"-")) : "-")."%",
            "jumlah_anggaran_pumk" => $this->jumlah_anggaran_pumk,
            "jangka_waktu_pembayaran" => ($this->kartu_angsuran ? (($this->kartu_angsuran->jangka_waktu_pembayaran??"-")) : "-")." Bulan",
        ];

        $konklusiAngsuranData = $this->kartu_angsuran?->jadwal_kartu_angsuran_details_pumk()->orderBy('jatuh_tempo', 'asc')->get();

        $totalAngsuran = $konklusiAngsuranData ? $konklusiAngsuranData->count() : 0;

        $angsuranTerlambat = $konklusiAngsuranData ? ($konklusiAngsuranData->filter(function ($item) {
                        return $item->status == "terlambat";
                    })->count()) : 0;

        $rataRataKeterlambatan = $konklusiAngsuranData ? ($konklusiAngsuranData->filter(function ($item) {
            return $item->status == "terlambat";
        })->map(function ($item) {
            if ($item->tanggal_bayar && $item->jatuh_tempo) {
                return $item->tanggal_bayar->diffInDays($item->jatuh_tempo);
            }
            return 0;
        })->avg()) : 0;

        $statusKeterlambatan = $angsuranTerlambat." dari ".$totalAngsuran;

        // $item->tanggal_bayar < now()
        $totalPembayaranSaatIni = $konklusiAngsuranData ? ($konklusiAngsuranData->filter(function ($item) {
                                    return $item->upload_bukti_bayar;
                                })->sum('total_bayar_ke_SMI')) : 0;

        $tglBayarTerakhir = $konklusiAngsuranData ? $konklusiAngsuranData->filter(function ($item) {
                                return $item->upload_bukti_bayar;
                            })->pluck('tanggal_bayar')->last() : null;
        $tglBayarTerakhir = Carbon::parse($tglBayarTerakhir)->format('Y-m-d');

        $jadwalPembayaranBerikutnya = $konklusiAngsuranData ? ($konklusiAngsuranData->filter(function ($item) {
                                    return $item->jatuh_tempo > now() && !$item->upload_bukti_bayar;
                                })->pluck('jatuh_tempo')->first()) : null;

        $paidAngsuran = $konklusiAngsuranData ? ($konklusiAngsuranData->filter(function ($item) {
                        return $item->upload_bukti_bayar;
                    })->count()) : 0;

        $persentasePembayaran = round($paidAngsuran / (($totalAngsuran == 0) ? 1 : $totalAngsuran) * 100);

        $periodeAngsuranTerbayar = "$paidAngsuran dari $totalAngsuran";

        $nilaiPembayaranBerikutnya = $konklusiAngsuranData ? ($konklusiAngsuranData->filter(function ($item) {
                                    return $item->jatuh_tempo > now() && !$item->upload_bukti_bayar;
                                })->pluck('total_bayar_ke_SMI')->first()) : null;

        // dd($paidAngsuran, $loanPerformance, $totalPembayaranSaatIni, $jadwalPembayaranBerikutnya, $persentasePembayaran, $periodeAngsuranTerbayar, $nilaiPembayaranBerikutnya);

        $konklusiAngsuran = [
            "statusKeterlambatan" => $statusKeterlambatan,
            "rataRataKeterlambatan" => round($rataRataKeterlambatan),
            "totalPembayaranSaatIni" => $totalPembayaranSaatIni,
            "tglBayarTerakhir" => $tglBayarTerakhir,
            "jadwalPembayaranBerikutnya" => $jadwalPembayaranBerikutnya,
            "persentasePembayaran" => $persentasePembayaran,
            "periodeAngsuranTerbayar" => $periodeAngsuranTerbayar,
            "nilaiPembayaranBerikutnya" => $nilaiPembayaranBerikutnya,
        ];

        $detailAngsuranLabels = [
            ["header" => "Angsuran ke-", "accessorKey" => "angsuran_ke"],
            ["header" => "Bulan", "accessorKey" => "bulan"],
            ["header" => "Pokok (Rp)", "accessorKey" => "pokok"],
            ["header" => "Bunga ".($this->kartu_angsuran ? (($this->kartu_angsuran->suku_bunga??"x")) : "x")."% (Rp)", "accessorKey" => "bunga"],
            ["header" => "Status", "accessorKey" => "status"],
            ["header" => "Angsuran", "accessorKey" => "nilai_angsuran_per_bulan"],
            ["header" => "Jasa Admin Porsi BUMN 5%", "accessorKey" => "jasa_admin_porsi_BUMN"],
            ["header" => "Jasa Admin Porsi BAV-PMVD 95%", "accessorKey" => "jasa_admin_porsi_BAV_PMVD"],
            ["header" => "Nilai Pembayaran ke SMI", "accessorKey" => "total_bayar_ke_SMI"],
            ["header" => "Sisa Pokok", "accessorKey" => "sisa_pokok"],
        ];

        $data = [
            "perhitunganLabels" => $perhitunganLabels,
            "perhitunganData" => $perhitunganData,
            "konklusiAngsuran" => $konklusiAngsuran,
            "detailAngsuranLabels" => $detailAngsuranLabels
        ];

        return $data;
    }
}

