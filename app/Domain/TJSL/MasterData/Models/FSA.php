<?php

namespace App\Domain\TJSL\MasterData\Models;
use App\Domain\IAM\Models\User;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class FSA extends Model
{
    use HasFactory;
    use SoftDeletes;

    protected $table = 'form_survey_awal_tjsl';
    protected $guarded = ['id'];

    public function proposal()
    {
        return $this->belongsTo(Proposal::class, 'proposal_id', 'id');
    }
    public function status()
    {
        return $this->belongsTo(StatusTJSL::class, 'status_id', 'id');
    }
    public function users() {
        return $this->belongsTo(User::class, 'users_pic_id', 'id');
    }
    public function survey()
    {
        return $this->hasOne(SurveyTjsl::class, 'id', 'fsa_id');
    }
    public function surveyOne()
    {
        return $this->hasOne(SurveyTjsl::class, 'fsa_id', 'id');
    }

    protected static function boot()
    {
        parent::boot();

        static::updated(function ($fsa) {
            if ($fsa->wasChanged('users_pic_id')) {
                // update proposal users_pic_id
                if ($fsa->proposal && $fsa->proposal->users_pic_id !== $fsa->users_pic_id) {
                    $fsa->proposal->users_pic_id = $fsa->users_pic_id;
                    $fsa->proposal->save();
                }
            }
        });
    }
}
