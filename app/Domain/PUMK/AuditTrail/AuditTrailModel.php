<?php

namespace App\Domain\PUMK\AuditTrail;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class AuditTrailModel extends Model
{
    use HasFactory;

    protected $table = "audits";

    public static function getModuleNameFromAuditableType($auditableType)
    {
        $map = [
            'App\Domain\PUMK\LembagaPenyalur\Models\LembagaPenyalurModels' => 'Lembaga Penyalur',
            'App\Domain\PUMK\LembagaPenyalur\Models\LembagaPenyalurDetailsModels' => 'Lembaga Penyalur',
            'App\Domain\PUMK\LembagaPenyalur\Models\LembagaPenyalurDetailsLocationsModels' => 'Lembaga Penyalur',
            'App\Domain\PUMK\RekapPenyaluran\Models\RekapPenyaluranModels' => 'Rekap Penyaluran',
            'App\Domain\PUMK\MasterData\Models\KartuAngsuran' => 'Kartu Angsuran',
            'App\Domain\PUMK\MasterData\Models\KartuAngsuranDetail' => 'Kartu Angsuran',
            'App\Domain\PUMK\MasterData\Models\KartuAngsuranJadwal' => 'Kartu Angsuran',
            'App\Domain\PUMK\MasterData\Models\Assessment' => 'Assessment',
            'App\Domain\PUMK\MasterData\Models\MemoProposal' => 'Memo Penyaluran',
            'App\Domain\PUMK\MasterData\Models\PKSModels' => 'PKS',
            'App\Domain\PUMK\MasterData\Models\VerifikasiModels' => 'Verifikasi',
            'App\Domain\PUMK\MasterData\Models\FpkkModels' => 'FPKK',
            'App\Domain\PUMK\MasterData\Models\SpmPumModels' => 'SPM PUM',
            'App\Domain\PUMK\MasterData\Models\MitraBinaanModels' => 'Mitra Binaan',
            'App\Domain\PUMK\MasterData\Models\MitraBinaanDetailModels' => 'Mitra Binaan',
            'App\Domain\PUMK\MasterData\Models\Covenant' => 'Covenant',
            'App\Domain\PUMK\MasterData\Models\CovenantDetail' => 'Covenant',
            'App\Domain\PUMK\MasterData\Models\Approval' => 'Covenant',
            'App\Domain\PUMK\MasterData\Models\Attachment' => 'Covenant',
            'App\Domain\PUMK\KalkulatorEkonomi\KalkulatorModel' => 'Kalkulator Ekonomi',
            'App\Domain\PUMK\MasterData\Models\NotificationPUMK' => 'Notifikasi',

            // add more mappings as needed
        ];

        return $map[$auditableType] ?? class_basename($auditableType);
    }

    public static function getModuleMapping()
    {
        return [
            'App\Domain\PUMK\LembagaPenyalur\Models\LembagaPenyalurModels' => 'Lembaga Penyalur',
            'App\Domain\PUMK\LembagaPenyalur\Models\LembagaPenyalurDetailsModels' => 'Lembaga Penyalur',
            'App\Domain\PUMK\LembagaPenyalur\Models\LembagaPenyalurDetailsLocationsModels' => 'Lembaga Penyalur',
            'App\Domain\PUMK\RekapPenyaluran\Models\RekapPenyaluranModels' => 'Rekap Penyaluran',
            'App\Domain\PUMK\MasterData\Models\KartuAngsuran' => 'Kartu Angsuran',
            'App\Domain\PUMK\MasterData\Models\KartuAngsuranDetail' => 'Kartu Angsuran',
            'App\Domain\PUMK\MasterData\Models\KartuAngsuranJadwal' => 'Kartu Angsuran',
            'App\Domain\PUMK\MasterData\Models\Assessment' => 'Assessment',
            'App\Domain\PUMK\MasterData\Models\MemoProposal' => 'Memo Penyaluran',
            'App\Domain\PUMK\MasterData\Models\PKSModels' => 'PKS',
            'App\Domain\PUMK\MasterData\Models\VerifikasiModels' => 'Verifikasi',
            'App\Domain\PUMK\MasterData\Models\FpkkModels' => 'FPKK',
            'App\Domain\PUMK\MasterData\Models\SpmPumModels' => 'SPM PUM',
            'App\Domain\PUMK\MasterData\Models\MitraBinaanModels' => 'Mitra Binaan',
            'App\Domain\PUMK\MasterData\Models\MitraBinaanDetailModels' => 'Mitra Binaan',
            'App\Domain\PUMK\MasterData\Models\Covenant' => 'Covenant',
            'App\Domain\PUMK\MasterData\Models\CovenantDetail' => 'Covenant',
            'App\Domain\PUMK\MasterData\Models\Approval' => 'Covenant',
            'App\Domain\PUMK\MasterData\Models\Attachment' => 'Covenant',
            'App\Domain\PUMK\KalkulatorEkonomi\KalkulatorModel' => 'Kalkulator Ekonomi',
            'App\Domain\PUMK\MasterData\Models\NotificationPUMK' => 'Notifikasi',
            // add more mappings as needed
        ];
    }
}
