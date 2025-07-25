<?php

namespace App\Domain\TJSL\MasterData\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Facades\Log;

class JenisStakeholder extends Model
{
    use HasFactory;
    use SoftDeletes;

    protected $table = 'jenis_stakeholder_tjsl';

    protected $guarded = ['id'];

    function stakeholders()
    {
        return $this->hasMany(Stakeholder::class, 'jenis_stakeholder_id', 'id');
    }

    function status()
    {
        return $this->belongsTo(StatusTJSL::class, 'status_id', 'id');
    }

    protected static function boot()
    {
        parent::boot();

        static::deleting(function ($jenisStakeholder) {
            Log::error('Jenis Stakeholder digunakan: id=' . $jenisStakeholder->id .
             ' Count='. $jenisStakeholder->stakeholders()->count());
            if ($jenisStakeholder->stakeholders()->count() > 0) {
                throw new \Exception('jenis stakeholder tidak bisa dihapus karena memiliki stakeholder.');
            }
        });

        static::deleted(function ($jenisStakeholder) {
            $jenisStakeholder->deleted_by = auth()->user()->id ?? null;
            $jenisStakeholder->save();
        });
    }
}
