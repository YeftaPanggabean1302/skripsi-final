<?php

namespace App\Domain\TJSL\MasterData\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class GeneralSetting extends Model
{
    use HasFactory;
    use SoftDeletes;
    protected $table = 'settings_tjsl';

    protected $guarded = ['id'];

    function status()
    {
        return $this->belongsTo(StatusTJSL::class, 'status_id', 'id');
    }

    protected static function boot()
    {
        parent::boot();

        static::deleted(function ($generalSetting) {
            $generalSetting->deleted_by = auth()->user()->id ?? null;
            $generalSetting->save();
        });
    }
}
