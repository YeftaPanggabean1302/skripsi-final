<?php

namespace App\Domain\TJSL\Notification;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class ReminderTJSl extends Model
{
    use HasFactory;
    use SoftDeletes;

    protected $table = 'reminder_tjsl';

    protected $fillable = [
        'requestable_type',
        'requestable_id',
        'message',
        'to_role',
        'to_user',
    ];
}
