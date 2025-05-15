<?php

namespace App\Domain\TJSL\MasterData\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class ProposalLembagaPenyalur extends Model
{
    use HasFactory;
    use SoftDeletes;

    protected $table = 'proposal_list_lembaga_penyalur_bantuan_tjsl';
    // protected $table = 'proposal_list_lembaga_penyalur_bantuan';
    protected $guarded = ['id'];

    public function masterLembagaPenyalur()
    {
        return $this->belongsTo(MasterLembagaPenyalur::class, 'master_lembaga_penyalur_bantuan_id', 'id');
    }
    public function proposal()
    {
        return $this->belongsTo(Proposal::class, 'proposal_id', 'id');
    }





    public function proposal() {
        return $this->belongsTo(Proposal::class, 'proposal_id', 'id');
    }

    public function masterLembagaPenyalur() {
        return $this->belongsTo(MasterLembagaPenyalur::class, 'master_lembaga_penyalur_bantuan_id', 'id');
    }
}
