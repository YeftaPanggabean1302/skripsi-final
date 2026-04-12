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

    public function financialPic()
    {
        return $this->belongsTo(User::class, 'financial_pic_id', 'id');
    }

    public function maps()
    {
        return $this->morphMany(MapsTjsl::class, 'requestable');
    }

    public function getStepProgressDokumentasiPenyaluran()
    {
        $relations = [
            'fsa' => [
                'instance' => $this->fsaOne,
                'label' => 'Form Screening Awal',
                'class' => 'fsa',
                'download_url' => '/tjsl/fsa/download/',
                'status_done' => ['selesai'],
                'status_draft' => ['draft'],
            ],
            'assessment' => [
                'instance' => $this->assessment,
                'label' => 'Assessment',
                'class' => 'assessment',
                'download_url' => '/tjsl/assessment/download/',
                'status_done' => ['selesai'],
                'status_draft' => ['draft'],
            ],
            'suratPernyataan' => [
                'instance' => $this->suratPernyataan,
                'label' => 'Surat Pernyataan',
                'class' => 'surat-pernyataan',
                'download_url' => '/tjsl/surat-pernyataan/download/',
                'status_done' => ['selesai'],
                'status_draft' => ['draft'],
            ],
            'pks' => [
                'instance' => $this->suratPernyataan && $this->suratPernyataan->perjanjianKerjaSama ? $this->suratPernyataan->perjanjianKerjaSama : null,
                'label' => 'Perjanjian Kerja Sama',
                'class' => 'pks',
                'download_url' => '/tjsl/pks/download/',
                'status_done' => ['selesai'],
                'status_draft' => ['draft'],
            ],
            'fpkk' => [
                'instance' => $this->fpkk,
                'label' => 'FPKK',
                'class' => 'fpkk',
                'download_url' => '/tjsl/fpkk/download/',
                'status_done' => ['selesai'],
                'status_draft' => ['draft'],
            ],
            'spmPum' => [
                'instance' => $this->spmPum,
                'label' => 'SPM PUM',
                'class' => 'spm-pum',
                'download_url' => '/tjsl/spm-pum/download/',
                'status_done' => ['selesai'],
                'status_draft' => ['draft'],
            ],
            'bast' => [
                'instance' => $this->bast,
                'label' => 'BAST',
                'class' => 'bast',
                'download_url' => '/tjsl/bast/download/',
                'status_done' => ['selesai'],
                'status_draft' => ['draft'],
            ],
        ];

        $steps = [];
        $statusDone = [];

        foreach ($relations as $key => $rel) {
            $obj = $rel['instance'];
            $status = $obj && $obj->status ? strtolower($obj->status->status) : '';

            // Check if SuratPernyataan Need PKS or not!
            if ($key == 'pks') {
                if ($relations['suratPernyataan']['instance'] && $relations['suratPernyataan']['instance']->status->status == 'Selesai') {
                    $statusDone = true;
                }

                if ($relations['suratPernyataan']['instance'] && $relations['suratPernyataan']['instance']->status->status == 'Draft') {
                    $statusDone = false;
                }

                if (!$relations['suratPernyataan']['instance']) {
                    $statusDone = false;
                }

            } else {
                $statusDone =  in_array($status, $rel['status_done']);
            }

            $steps[$key] = [
                'label' => $rel['label'],
                'class' => $rel['class'],
                'completed' =>  $statusDone,
                'drafted' => in_array($status, $rel['status_draft']),
                'active' => $obj ? !in_array($status, $rel['status_done']) : false,
                'non-active' => $obj ? in_array($status, $rel['status_done']) ? false : true : false,
                'id' => $obj ? $obj->id : 0,
                'download_url' => $rel['download_url'] . ($obj ? $obj->id : 0),
            ];
        }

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
