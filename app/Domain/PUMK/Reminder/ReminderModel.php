<?php

namespace App\Domain\PUMK\Reminder;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class ReminderModel extends Model
{
    use SoftDeletes;
    use HasFactory;

    protected $table = "reminder_pumk";

    protected $guarded = ['id'];
}
