<?php

namespace App\Domain\PUMK\Notification\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Notification extends Model
{
    use SoftDeletes;

    protected $table = 'notification_pumk';

    protected $fillable = [
        'media',
        'modul',
        'subject',
        'trigger',
        'schedule',
        'due',
        'to',
        'cc',
        'bcc',
        'message',
        'is_active',
        'created_by',
        'updated_by',
    ];

    /**
     * Get notification rule for email based on module and trigger
     *
     * @param string $module
     * @param string $trigger
     * @return self|null
     */
    public static function getEmailRule($module, $trigger)
    {
        return self::where('media', 'email')
                  ->where('modul', $module)
                  ->where('trigger', $trigger)
                  ->where('is_active', 1)
                  ->whereNull('deleted_at')
                  ->first();
    }
}
