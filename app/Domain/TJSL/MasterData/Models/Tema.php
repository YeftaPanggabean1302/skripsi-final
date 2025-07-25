<?php

namespace App\Domain\TJSL\MasterData\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Facades\Log;

class Tema extends Model
{
    use HasFactory;
    use SoftDeletes;
    protected $table = 'tema_tjsl';

    protected $guarded = ['id'];

    public function proposal()
    {
        return $this->hasMany(Proposal::class, 'tema_id', 'id');
    }

    function status()
    {
        return $this->belongsTo(StatusTJSL::class, 'status_id', 'id');
    }

    protected static function boot()
    {
        parent::boot();

        static::deleting(function ($tema) {
            Log::error('Jenis Stakeholder digunakan: id=' . $tema->id .
             ' Count='. $tema->proposal()->count());
            if ($tema->proposal()->count() > 0) {
                throw new \Exception('tema tidak bisa dihapus karena memiliki proposal.');
            }
        });

        static::deleted(function ($tema) {
            $tema->deleted_by = auth()->user()->id ?? null;
            $tema->save();
        });
    }
}
