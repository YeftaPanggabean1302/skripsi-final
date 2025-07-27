<?php

namespace App\Domain\TJSL\MasterData\Models;

use App\Domain\IAM\Models\User;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Facades\Log;

class Proposal extends Model
{
    use HasFactory;
    use SoftDeletes;

    protected $table = 'proposal_tjsl';

    protected $guarded = ['id'];

    public function approvals()
    {
        return $this->morphMany(Approval::class, 'requestable');
    }

    public function users()
    {
        return $this->belongsTo(User::class, 'users_pic_id', 'id');
    }

    public function tema()
    {
        return $this->belongsTo(Tema::class, 'tema_id', 'id');
    }

    public function wilayah()
    {
        return $this->belongsTo(Wilayah::class, 'wilayah_id', 'id');
    }

    public function status()
    {
        return $this->belongsTo(StatusTJSL::class, 'status_proposal_id', 'id');
    }

    public function status_tandatangan()
    {
        return $this->belongsTo(StatusTJSL::class, 'status_tanda_tangan_id', 'id');
    }

    public function stakeholder()
    {
        return $this->belongsTo(Stakeholder::class, 'stakeholder_id', 'id');
    }

    public function lembagaPenerimaBantuan()
    {
        return $this->belongsTo(LembagaPenerimaBantuan::class, 'lembaga_penerima_bantuan_id', 'id');
    }

    public function fsa()
    {
        return $this->hasMany(FSA::class, 'proposal_id', 'id');
    }

    public function fsaOne()
    {
        return $this->hasOne(FSA::class, 'proposal_id', 'id');
    }

    public function assessment()
    {
        return $this->hasOne(AssessmentTJSL::class, 'proposal_id', 'id');
    }

    public function fpkk()
    {
        return $this->hasOne(FPKK::class, 'proposal_id', 'id');
    }

    public function suratPernyataan()
    {
        return $this->hasOne(SuratPernyataan::class, 'proposal_id', 'id');
    }

    public function bast()
    {
        return $this->hasOne(BastTjsl::class, 'proposal_id', 'id');
    }

    public function spmPum()
    {
        return $this->hasOne(Spm_Pum::class, 'proposal_id', 'id');
    }

    protected static function boot()
    {
        parent::boot();

        static::updated(function ($proposal) {
            if ($proposal->wasChanged('users_pic_id')) {
                // update users_pic_id in fsa if exists
                if ($proposal->fsaOne) {
                    if ($proposal->fsaOne->users_pic_id !== $proposal->users_pic_id) {
                        $proposal->fsaOne->users_pic_id = $proposal->users_pic_id;
                        $proposal->fsaOne->save();
                    }
                    // update users_pic_id in survey if exists
                    if ($proposal->fsaOne->survey) {
                        if ($proposal->fsaOne->survey->users_pic_id !== $proposal->users_pic_id) {
                            $proposal->fsaOne->survey->users_pic_id = $proposal->users_pic_id;
                            $proposal->fsaOne->survey->save();
                        }
                    }
                }

                // update users_pic_id in assessment if exists
                if ($proposal->assessment) {
                    if ($proposal->assessment->users_pic_id !== $proposal->users_pic_id) {
                        $proposal->assessment->users_pic_id = $proposal->users_pic_id;
                        $proposal->assessment->save();
                    }
                }

                // update surat pernyataan if exists
                if ($proposal->suratPernyataan) {
                    if ($proposal->suratPernyataan->users_pic_id !== $proposal->users_pic_id) {
                        $proposal->suratPernyataan->users_pic_id = $proposal->users_pic_id;
                        $proposal->suratPernyataan->save();
                    }

                    // update perjanjian kerja sama if exists
                    if ($proposal->suratPernyataan->perjanjianKerjaSama) {
                        if ($proposal->suratPernyataan->perjanjianKerjaSama->users_pic_id !== $proposal->users_pic_id) {
                            $proposal->suratPernyataan->perjanjianKerjaSama->users_pic_id = $proposal->users_pic_id;
                            $proposal->suratPernyataan->perjanjianKerjaSama->save();
                        }
                    }
                }
            }

            // update fpkk if exists
            if ($proposal->fpkk) {
                if ($proposal->fpkk->users_pic_id !== $proposal->users_pic_id) {
                    $proposal->fpkk->users_pic_id = $proposal->users_pic_id;
                    $proposal->fpkk->save();
                }
            }

            // update spm_pum if exists
            if ($proposal->spmPum) {
                if ($proposal->spmPum->users_pic_id !== $proposal->users_pic_id) {
                    $proposal->spmPum->users_pic_id = $proposal->users_pic_id;
                    $proposal->spmPum->save();
                }
            }

            // update bast if exists
            if ($proposal->bast) {
                if ($proposal->bast->users_pic_id !== $proposal->users_pic_id) {
                    $proposal->bast->users_pic_id = $proposal->users_pic_id;
                    $proposal->bast->save();
                }
            }
        });
    }
}
