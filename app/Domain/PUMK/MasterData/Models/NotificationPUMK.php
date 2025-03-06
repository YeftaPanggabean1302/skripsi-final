<?php

namespace App\Domain\PUMK\MasterData\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class NotificationPUMK extends Model
{
    use HasFactory;
    use SoftDeletes;

    protected $table = 'notification_pumk';

    protected $guarded = ['id'];
}
