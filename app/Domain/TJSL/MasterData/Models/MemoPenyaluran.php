<?php

namespace App\Domain\TJSL\MasterData\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use App\Domain\IAM\Models\User;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class MemoPenyaluran extends Model
{
    use HasFactory;
    use SoftDeletes;

    protected $table = 'memo_penyaluran_tjsl';
    protected $guarded = ['id'];

    public function memoPayung()
    {
        return $this->belongsTo(MemoPayung::class, 'memo_payung_id');
    }
    public function status()
    {
        return $this->belongsTo(StatusTJSL::class, 'status_id');
    }
    public function users()
    {
        return $this->belongsTo(User::class, 'users_pic_id');
    }
}
