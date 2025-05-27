<?php

namespace App\Domain\TJSL\MasterData\Models;

use App\Domain\IAM\Models\User;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Proposal extends Model
{
    use HasFactory;
    use SoftDeletes;

    protected $table = 'proposal_tjsl';

    protected $guarded = ['id'];

    public function proposalLembagaPenerima()  {
        return $this->hasMany(ProposalLembagaPenerima::class, 'proposal_id', 'id');
    }

    public function proposalLembagaPenyalur()  {
        return $this->hasOne(ProposalLembagaPenyalur::class, 'proposal_id', 'id');
    }

    public function users() {
        return $this->belongsTo(User::class, 'users_pic_id', 'id');

    }

    public function tema() {
        return $this->belongsTo(Tema::class, 'tema_id', 'id');
    }

    public function wilayah()
    {
        return $this->belongsTo(Wilayah::class, 'wilayah_id', 'id');
    }

    public function status() {
        return $this->belongsTo(StatusTJSL::class, 'status_proposal_id', 'id');
    }

    public function stakeholder()
    {
        return $this->belongsTo(Stakeholder::class, 'stakeholder_id', 'id');
    }

    public function lembagaPenerimaBantuan()
    {
        return $this->belongsTo(LembagaPenerimaBantuan::class, 'lembaga_penerima_bantuan_id', 'id');
    }

    public function fsa(){
        return $this->hasMany(FSA::class, 'proposal_id', 'id');
    }
}
