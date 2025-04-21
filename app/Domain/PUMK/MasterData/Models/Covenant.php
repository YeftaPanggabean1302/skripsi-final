<?php

namespace App\Domain\PUMK\MasterData\Models;

use App\Domain\IAM\Models\User;
use App\Domain\PUMK\LembagaPenyalur\Models\LembagaPenyalurDetailsModels;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use OwenIt\Auditing\Auditable as AuditingAuditable;
use OwenIt\Auditing\Contracts\Auditable;

class Covenant extends Model implements Auditable
{
    use SoftDeletes;
    use HasFactory;
    use AuditingAuditable;

    protected $table = 'covenants_pumk';

    protected $guarded = ['id'];

    protected $moduleName = 'covenant';

    public function lembaga_penyaluran_details_pumk()
    {
        return $this->belongsTo(LembagaPenyalurDetailsModels::class, 'lembaga_penyaluran_details_pumk_id', 'id');
    }

    public function sektor_penyaluran_pumk()
    {
        return $this->belongsTo(SektorPenyalurModels::class, 'sektor_penyaluran_pumk_id', 'id');
    }

    public function perjanjian_kerjasama_pumk()
    {
        return $this->belongsTo(PKSModels::class, 'perjanjian_kerjasama_pumk_id', 'id');
    }

    public function created_by_user()
    {
        return $this->belongsTo(User::class, 'created_by', 'id');
    }

    public function updated_by_user()
    {
        return $this->belongsTo(User::class, 'updated_by', 'id');
    }

    public function module()
    {
        return $this->belongsTo(Module::class, 'module_pumk_id', 'id');
    }

    public function covenantDetails()
    {
        return $this->hasMany(CovenantDetail::class, 'covenant_pumk_id', 'id');
    }

    public function detailCovenantLabels()
    {
        $labels = [
            [
                "label" => "Nama Covenant",
                "key" => "nama_covenant",
            ],
            [
                "label" => "Tahun Penyaluran",
                "key" => "tahun_penyaluran",
            ],
            [
                "label" => "Nama Lembaga Penyalur",
                "key" => "nama_lembaga",
            ],
            [
                "label" => "Nomor PKS / Surat Pernyataan",
                "key" => "nomor_pks",
            ],
            [
                "label" => "Tanggal PKS",
                "key" => "tanggal_pks",
            ],
            [
                "label" => "Pasal / Nomor",
                "key" => "pasal",
            ],
            [
                "label" => "Periode",
                "key" => "periode",
            ],
            [
                "label" => "Jenis Dokumen",
                "key" => "nama_dokumen",
            ],
        ];

        return $labels;
    }
}
