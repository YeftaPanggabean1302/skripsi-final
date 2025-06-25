<?php

namespace App\Domain\TJSL\MasterData\Models;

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
}
