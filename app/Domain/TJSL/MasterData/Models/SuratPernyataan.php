<?php

namespace App\Domain\TJSL\MasterData\Models;

use App\Domain\IAM\Models\User;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class SuratPernyataan extends Model
{
    use HasFactory;
    use SoftDeletes;
    protected $table = 'surat_pernyataan_tjsl';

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

    public function perjanjianKerjaSama()
    {
        return $this->hasOne(PksTjsl::class, 'surat_pernyataan_id', 'id');
    }
}
