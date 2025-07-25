<?php

namespace App\Domain\TJSL\MasterData\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Facades\Log;

class PartaiTJSL extends Model
{
    use HasFactory;
    use SoftDeletes;

    protected $table = 'partai_tjsl';

    protected $guarded = ['id'];

    function stakeholders()
    {
        return $this->hasMany(Stakeholder::class, 'partai_id', 'id');
    }

    public function status()
    {
        return $this->belongsTo(StatusTJSL::class, 'status_id', 'id');
    }

    protected static function boot()
    {
        parent::boot();

        static::deleting(function ($partai) {
            if ($partai->stakeholders()->count() > 0) {
                Log::error('Jenis Stakeholder digunakan: id=' . $partai->id .
                    ' Count=' . $partai->stakeholders()->count());
                throw new \Exception('Partai tidak bisa dihapus karena memiliki stakeholder.');
            }
        });

        static::deleted(function ($partai) {
            $partai->deleted_by = auth()->user()->id ?? null;
            $partai->save();
        });
    }
}
