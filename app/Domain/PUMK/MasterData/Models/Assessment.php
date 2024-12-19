<?php

namespace App\Domain\PUMK\MasterData\Models;

use App\Domain\PUMK\LembagaPenyalur\Models\LembagaPenyalurDetailsModels;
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
        });
    }

}
