<?php

namespace App\Domain\PUMK\MasterData\Models;

use App\Domain\IAM\Models\User;
use App\Domain\PUMK\LembagaPenyalur\Models\LembagaPenyalurDetailsModels;
use App\Domain\PUMK\RekapPenyaluran\Models\RekapPenyaluranModels;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use OwenIt\Auditing\Auditable as AuditingAuditable;
use OwenIt\Auditing\Contracts\Auditable;

class Assessment extends Model implements Auditable
{
    use SoftDeletes;
    use HasFactory;
    use AuditingAuditable;

    protected $table = "assessment_pumk";

    protected $guarded = ['id'];

    public function lembaga_penyaluran_details_pumk() {
        return $this->hasOne(LembagaPenyalurDetailsModels::class, 'id', 'lembaga_penyaluran_details_pumk_id');
    }

    public function rekap_penyaluran()  {
        return $this->hasOne(RekapPenyaluranModels::class, 'id_lembaga_penyaluran_details_pumk', 'lembaga_penyaluran_details_pumk_id');
    }

    public function memo_penyaluran() {
        return $this->hasOne(MemoProposal::class, 'assessment_pumk_id', 'id');
    }

    public function pks() {
        return $this->hasOne(PKSModels::class, 'assessment_pumk_id', 'id');
    }

    public function verifikasi() {
        return $this->hasOne(VerifikasiModels::class, 'assessment_pumk_id', 'id');
    }

    public function fpkk() {
        return $this->hasOne(FpkkModels::class, 'assessment_pumk_id', 'id');
    }

    public function spm_pum() {
        return $this->hasOne(SpmPumModels::class, 'assessment_pumk_id', 'id');
    }

    public function bast() {
        return $this->hasOne(BastModels::class, 'assessment_pumk_id', 'id');
    }

    public function created_by_user() {
        return $this->belongsTo(User::class, 'created_by', 'id');
    }

    public function updated_by_user() {
        return $this->belongsTo(User::class, 'updated_by', 'id');
    }

    protected static function boot()
    {
        parent::boot();
        static::deleting(function ($post) {
            $post->memo_penyaluran()->delete();
            $post->pks()->delete();
            $post->verifikasi()->delete();
            $post->fpkk()->delete();
            $post->spm_pum()->delete();
            $post->bast()->delete();
            $post->rekap_penyaluran()->delete();
        });
    }

    public function detailLabels()
    {
        $labels = [
            ["label" => "Nama File Assesment", "key" => "nama_file_assessment"],
            ["label" => "Tanggal Assesment", "key" => "tanggal_assessment"],
            ["label" => "Tahun Penyaluran", "key" => "tahun_penyaluran"],
            ["label" => "Sektor Bantuan", "key" => "sektor_bantuan"],
            ["label" => "Jumlah Anggaran PUMK", "key" => "jumlah_anggaran"],
            ["label" => "Jumlah Mitra Binaan", "key" => "jumlah_mitra_binaan"],
            ["label" => "File Assessment", "key" => "upload_file"],
        ];

        return $labels;
    }
}
