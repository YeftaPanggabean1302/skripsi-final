<?php

namespace App\Domain\ActivityLog\Models;

use Illuminate\Database\Eloquent\Model;

class LoginActivity extends Model
{
    protected $guarded = [];

    public static function newInsert(string $type = 'login'): void
    {
        $user = auth()->user();

        if ($user) {
            self::create([
                'user_id' => $user->id,
                'type' => $type,
                'ip_address' => request()->ip(),
                'user_agent' => request()->userAgent(),
            ]);
        }
    }
}
