<?php

namespace App\Domain\TJSL\MasterData\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class ProposalLembagaPenerima extends Model
{
    use HasFactory;
    use SoftDeletes;

    protected $table = 'proposal_list_lembaga_penerima_bantuan_tjsl';
    protected $guarded = ['id'];
}
