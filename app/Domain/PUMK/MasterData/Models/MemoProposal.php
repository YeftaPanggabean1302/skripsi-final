<?php

namespace App\Domain\PUMK\MasterData\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class MemoProposal extends Model
{
    use HasFactory;

    protected $table = "memo_penyaluran_pumk";

    protected $guarded = ['id'];
}
