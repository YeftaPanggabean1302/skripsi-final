<?php

namespace App\Domain\PUMK\MasterData\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class HistoryLogModels extends Model
{
    use HasFactory;
    use SoftDeletes;

    protected $table = "history_changes_log_pumk";
}
