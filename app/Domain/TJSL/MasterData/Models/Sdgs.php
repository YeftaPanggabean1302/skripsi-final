<?php

namespace App\Domain\TJSL\MasterData\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Facades\Log;

class Sdgs extends Model
{
    use HasFactory;
    use SoftDeletes;
    protected $table = 'sdgs_tjsl';

    protected $guarded = ['id'];

    function status()
    {
        return $this->belongsTo(StatusTJSL::class, 'status_id', 'id');
    }
    protected static function boot()
    {
        parent::boot();

        static::deleted(function ($sdgs) {
            $sdgs->deleted_by = auth()->user()->id ?? null;
            $sdgs->save();
        });
    }
}
