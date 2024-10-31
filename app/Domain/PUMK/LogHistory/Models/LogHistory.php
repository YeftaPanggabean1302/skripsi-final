<?php

namespace App\Domain\PUMK\LogHistory\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class LogHistory extends Model
{
    use HasFactory;

    protected $table = "history_changes_log_pumk";
}
