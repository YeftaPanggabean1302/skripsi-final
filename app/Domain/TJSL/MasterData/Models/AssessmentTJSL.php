<?php

namespace App\Domain\TJSL\MasterData\Models;
use App\Domain\IAM\Models\User;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class AssessmentTJSL extends Model
{
    use HasFactory;
    use SoftDeletes;

    protected $table = 'assessment_tjsl';
    protected $guarded = ['id'];
    public function proposal()
    {
        return $this->belongsTo(Proposal::class, 'proposal_id', 'id');
    }

    public function status()
    {
        return $this->belongsTo(StatusTJSL::class, 'status_id', 'id');
    }
    public function sdgs(){
        return $this->belongsTo(Sdgs::class,'sdgs_id','id');
    }
    public function tema(){
        return $this->belongsTo(Tema::class,'tema_id','id');
    }
    public function users() {
        return $this->belongsTo(User::class, 'users_pic_id', 'id');
    }

    protected static function boot()
    {
        parent::boot();

        static::updated(function ($assessment) {
            if ($assessment->wasChanged('users_pic_id')) {
                // update proposal users_pic_id
                if ($assessment->proposal && $assessment->proposal->users_pic_id !== $assessment->users_pic_id) {
                    $assessment->proposal->users_pic_id = $assessment->users_pic_id;
                    $assessment->proposal->save();
                }
            }
        });
    }
}
