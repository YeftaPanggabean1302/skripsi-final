<?php

namespace App\Domain\TJSL\LogHistory\Models;

use App\Domain\IAM\Models\User;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class LogHistoryTjsl extends Model
{
    use SoftDeletes;
    use HasFactory;

    protected $table = "history_changes_log_tjsl";

    function user()  {
        return $this->belongsTo(User::class, 'created_by', 'id');
    }
}
