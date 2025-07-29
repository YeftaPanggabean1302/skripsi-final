<?php

namespace App\Domain\TJSL\MasterData\Models;

use App\Domain\IAM\Models\User;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class BastTjsl extends Model
{
    use HasFactory;
    use SoftDeletes;

    protected $table = 'bast_tjsl';

    protected $guarded = ['id'];

    public function proposal()
    {
        return $this->belongsTo(Proposal::class, 'proposal_id', 'id');
    }

    public function status()
    {
        return $this->belongsTo(StatusTJSL::class, 'status_id', 'id');
    }

    public function users()
    {
        return $this->belongsTo(User::class, 'users_pic_id', 'id');
    }

    protected static function boot()
    {
        parent::boot();

        static::updated(function ($bast) {
            if ($bast->wasChanged('users_pic_id')) {
                // update proposal users_pic_id
                if ($bast->proposal && $bast->proposal->users_pic_id !== $bast->users_pic_id) {
                    $bast->proposal->users_pic_id = $bast->users_pic_id;
                    $bast->proposal->save();
                }
            }
        });
    }
}
