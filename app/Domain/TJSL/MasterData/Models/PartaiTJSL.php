<?php

namespace App\Domain\TJSL\MasterData\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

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

    protected static function boot()
    {
        parent::boot();

        static::deleting(function ($partai) {
            if ($partai->stakeholders()->count() > 0) {
                throw new \Exception('Partai tidak bisa dihapus karena memiliki stakeholder.');
            }
        });
    }
}
