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

    public function getStepProgressDokumentasiPenyaluran()
    {
        $fsa = $this->fsaOne ? $this->fsaOne : false;
        $survey = $this->fsaOne ? ($this->fsaOne->surveyOne ? $this->fsaOne->surveyOne : false) : false;
        $assessment = $this->assessment ? $this->assessment : false;
        $suratPernyataan = $this->suratPernyataan ? $this->suratPernyataan : false;
        $pks = $this->suratPernyataan ? ($this->suratPernyataan->perjanjianKerjaSama ? $this->suratPernyataan->perjanjianKerjaSama : false) : false;
        $fpkk = $this->fpkk ? $this->fpkk : false;
        $spmPum = $this->spmPum ? $this->spmPum : false;
        $bast = $this->bast ? $this->bast : false;

        $steps = [
            'fsa' => [
                'label' => 'Form Screening Awal',
                'class' => 'fsa',
                'completed' => $fsa ? (in_array(strtolower($fsa->status->status), ['selesai']) ? true : false) : false,
                'drafted' => $fsa ? (in_array(strtolower($fsa->status->status), ['draft']) ? true : false) : false,
                'active' => $fsa ? (!in_array(strtolower($fsa->status->status), ['selesai']) ? true : false) : false,
                'non-active' => $fsa ? (in_array(strtolower($fsa->status->status), ['selesai']) ? false : true) : false,
                'id' => $fsa ? $fsa->id : 0,
                'download_url' => "/tjsl/fsa/download/" . ($fsa ? $fsa->id : 0),
            ],
            // 'survey' => [
            //     'label' => 'Survey',
            //     'class' => 'survey',
            //     'completed' => $survey ? (in_array(strtolower($survey->status->status), ['survei', 'tidak survei']) ? true : false) : false,
            //     'drafted' => $survey ? (in_array(strtolower($survey->status->status), ['draft']) ? true : false) : false,
            //     'active' => $survey ? (!in_array(strtolower($survey->status->status), ['survei', 'tidak survei']) ? true : false) : false,
            //     'non-active' => $survey ? (in_array(strtolower($survey->status->status), ['survei', 'tidak survei']) ? false : true) : false,
            //     'id' => $survey ? $survey->id : 0,
            //     'download_url' => "/tjsl/survey/download/" . ($survey ? $survey->id : 0),
            // ],
            'assessment' => [
                'label' => 'Assessment',
                'class' => 'assessment',
                'completed' => $assessment ? (in_array(strtolower($assessment->status->status), ['selesai']) ? true : false) : false,
                'drafted' => $assessment ? (in_array(strtolower($assessment->status->status), ['draft']) ? true : false) : false,
                'active' => $assessment ? (!in_array(strtolower($assessment->status->status), ['selesai']) ? true : false) : false,
                'non-active' => $assessment ? (in_array(strtolower($assessment->status->status), ['selesai']) ? false : true) : false,
                'id' => $assessment ? $assessment->id : 0,
                'download_url' => "/tjsl/assessment/download/" . ($assessment ? $assessment->id : 0),
            ],
            'suratPernyataan' => [
                'label' => 'Surat Pernyataan',
                'class' => 'surat-pernyataan',
                'completed' => $suratPernyataan ? (in_array(strtolower($suratPernyataan->status->status), ['selesai']) ? true : false) : false,
                'drafted' => $suratPernyataan ? (in_array(strtolower($suratPernyataan->status->status), ['draft']) ? true : false) : false,
                'active' => $suratPernyataan ? (!in_array(strtolower($suratPernyataan->status->status), ['selesai']) ? true : false) : false,
                'non-active' => $suratPernyataan ? (in_array(strtolower($suratPernyataan->status->status), ['selesai']) ? false : true) : false,
                'id' => $suratPernyataan ? $suratPernyataan->id : 0,
                'download_url' => "/tjsl/surat-pernyataan/download/" . ($suratPernyataan ? $suratPernyataan->id : 0),
            ],
            'spk' => [
                'label' => 'Perjanjian Kerja Sama',
                'class' => 'pks',
                'completed' => $pks ? (in_array(strtolower($pks->status->status), ['selesai']) ? true : false) : false,
                'drafted' => $pks ? (in_array(strtolower($pks->status->status), ['draft']) ? true : false) : false,
                'active' => $pks ? (!in_array(strtolower($pks->status->status), ['selesai']) ? true : false) : false,
                'non-active' => $pks ? (in_array(strtolower($pks->status->status), ['selesai']) ? false : true) : false,
                'id' => $pks ? $pks->id : 0,
                'download_url' => "/tjsl/pks/download/" . ($pks ? $pks->id : 0),
            ],
            'fpkk' => [
                'label' => 'FPKK',
                'class' => 'fpkk',
                'completed' => $fpkk ? (in_array(strtolower($fpkk->status->status), ['selesai']) ? true : false) : false,
                'drafted' => $fpkk ? (in_array(strtolower($fpkk->status->status), ['draft']) ? true : false) : false,
                'active' => $fpkk ? (!in_array(strtolower($fpkk->status->status), ['selesai']) ? true : false) : false,
                'non-active' => $fpkk ? (in_array(strtolower($fpkk->status->status), ['selesai']) ? false : true) : false,
                'id' => $fpkk ? $fpkk->id : 0,
                'download_url' => "/tjsl/fpkk/download/" . ($fpkk ? $fpkk->id : 0),
            ],
            'spmPum' => [
                'label' => 'SPM PUM',
                'class' => 'spm-pum',
                'completed' => $spmPum ? (in_array(strtolower($spmPum->status->status), ['selesai']) ? true : false) : false,
                'drafted' => $spmPum ? (in_array(strtolower($spmPum->status->status), ['draft']) ? true : false) : false,
                'active' => $spmPum ? (!in_array(strtolower($spmPum->status->status), ['selesai']) ? true : false) : false,
                'non-active' => $spmPum ? (in_array(strtolower($spmPum->status->status), ['selesai']) ? false : true) : false,
                'id' => $spmPum ? $spmPum->id : 0,
                'download_url' => "/tjsl/spm-pum/download/" . ($spmPum ? $spmPum->id : 0),
            ],
            'bast' => [
                'label' => 'BAST',
                'class' => 'bast',
                'completed' => $bast ? (in_array(strtolower($bast->status->status), ['selesai']) ? true : false) : false,
                'drafted' => $bast ? (in_array(strtolower($bast->status->status), ['draft']) ? true : false) : false,
                'active' => $bast ? (!in_array(strtolower($bast->status->status), ['selesai']) ? true : false) : false,
                'non-active' => $bast ? (in_array(strtolower($bast->status->status), ['selesai']) ? false : true) : false,
                'id' => $bast ? $bast->id : 0,
                'download_url' => "/tjsl/bast/download/" . ($bast ? $bast->id : 0),
            ],
        ];
        return $steps;
    }

    protected static function boot()
    {
        parent::boot();

        static::updated(function ($proposal) {
            if ($proposal->wasChanged('users_pic_id')) {
                // update users_pic_id in fsa if exists
                if ($proposal->fsaOne) {
                    if ($proposal->fsaOne->users_pic_id !== $proposal->users_pic_id) {
                        Log::info('Updating FSA users_pic_id for proposal: ' . $proposal->fsaOne->users_pic_id . ' to ' . $proposal->users_pic_id . ' by ' . auth()->user()->name);
                        $proposal->fsaOne->users_pic_id = $proposal->users_pic_id;
                        $proposal->fsaOne->save();
                        // update users_pic_id in survey if exists
                    }
                    if ($proposal->fsaOne->surveyOne) {
                        Log::info('Updating surveyOne users_pic_id for proposal: ' . $proposal->fsaOne->surveyOne->users_pic_id . ' to ' . $proposal->users_pic_id . ' by ' . auth()->user()->name);
                        if ($proposal->fsaOne->surveyOne->users_pic_id !== $proposal->users_pic_id) {
                            $proposal->fsaOne->surveyOne->users_pic_id = $proposal->users_pic_id;
                            $proposal->fsaOne->surveyOne->save();
                        }
                    }
                }

                // update users_pic_id in assessment if exists
                if ($proposal->assessment) {
                    if ($proposal->assessment->users_pic_id !== $proposal->users_pic_id) {
                        Log::info('Updating assessment users_pic_id for proposal: ' . $proposal->assessment->users_pic_id . ' to ' . $proposal->users_pic_id . ' by ' . auth()->user()->name);
                        $proposal->assessment->users_pic_id = $proposal->users_pic_id;
                        $proposal->assessment->save();
                    }
                }

                // update surat pernyataan if exists
                if ($proposal->suratPernyataan) {
                    if ($proposal->suratPernyataan->users_pic_id !== $proposal->users_pic_id) {
                        Log::info('Updating surat pernyataan users_pic_id for proposal: ' . $proposal->suratPernyataan->users_pic_id . ' to ' . $proposal->users_pic_id . ' by ' . auth()->user()->name);
                        $proposal->suratPernyataan->users_pic_id = $proposal->users_pic_id;
                        $proposal->suratPernyataan->save();
                    }
                }
            }

            // update fpkk if exists
            if ($proposal->fpkk) {
                if ($proposal->fpkk->users_pic_id !== $proposal->users_pic_id) {
                    Log::info('Updating FPKK users_pic_id for proposal: ' . $proposal->fpkk->users_pic_id . ' to ' . $proposal->users_pic_id . ' by ' . auth()->user()->name);
                    $proposal->fpkk->users_pic_id = $proposal->users_pic_id;
                    $proposal->fpkk->save();
                }
            }

            // update spm_pum if exists
            if ($proposal->spmPum) {
                if ($proposal->spmPum->users_pic_id !== $proposal->users_pic_id) {
                    Log::info('Updating SPM PUM users_pic_id for proposal: ' . $proposal->spmPum->users_pic_id . ' to ' . $proposal->users_pic_id . ' by ' . auth()->user()->name);
                    $proposal->spmPum->users_pic_id = $proposal->users_pic_id;
                    $proposal->spmPum->save();
                }
            }

            // update bast if exists
            if ($proposal->bast) {
                if ($proposal->bast->users_pic_id !== $proposal->users_pic_id) {
                    Log::info('Updating BAST users_pic_id for proposal: ' . $proposal->bast->users_pic_id . ' to ' . $proposal->users_pic_id . ' by ' . auth()->user()->name);
                    $proposal->bast->users_pic_id = $proposal->users_pic_id;
                    $proposal->bast->save();
                }
            }
        });
    }
}
