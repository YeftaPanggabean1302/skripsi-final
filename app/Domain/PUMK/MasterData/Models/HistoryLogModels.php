<?php

namespace App\Domain\PUMK\MasterData\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class HistoryLogModels extends Model
{
    use HasFactory;

    protected $table = "history_changes_log_pumk";
}
