<?php

namespace App\Domain\TJSL\MasterData\Models;

use App\Domain\IAM\Models\User;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class FPKK extends Model
{
    use HasFactory;
    use SoftDeletes;

    protected $table = 'fpkk_tjsl';

    protected $guarded = ['id'];

    public function proposal()
    {
        return $this->belongsTo(Proposal::class, 'proposal_id', 'id');
    }

    public function termins()
    {
        return $this->hasMany(FPKKTermin::class, 'fpkk_id');
    }

    public function usersPic() {
        return $this->belongsTo(User::class, 'users_pic_id', 'id');
    }

    public function financialPic() {
        return $this->belongsTo(User::class, 'financial_pic_id', 'id');
    }

    public function status()  {
        return $this->belongsTo(StatusTJSL::class, 'status_id', 'id');
    }

    protected static function boot()
    {
        parent::boot();

        static::updated(function ($fpkk) {
            if ($fpkk->wasChanged('users_pic_id')) {
                // update proposal users_pic_id
                if ($fpkk->proposal && $fpkk->proposal->users_pic_id !== $fpkk->users_pic_id) {
                    $fpkk->proposal->users_pic_id = $fpkk->users_pic_id;
                    $fpkk->proposal->save();
                }
            }
        });
    }
}
