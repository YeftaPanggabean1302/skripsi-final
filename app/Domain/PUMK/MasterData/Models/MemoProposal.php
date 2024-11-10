<?php

namespace App\Domain\PUMK\MasterData\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class MemoProposal extends Model
{
    use SoftDeletes;
    use HasFactory;

    protected $table = "memo_penyaluran_pumk";

    protected $guarded = ['id'];
}
