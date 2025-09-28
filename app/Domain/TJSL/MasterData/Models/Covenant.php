<?php

namespace App\Domain\TJSL\MasterData\Models;

use App\Domain\IAM\Models\User;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Covenant extends Model
{
    use HasFactory;
    use SoftDeletes;

    protected $table = 'covenant_tjsl';

    protected $guarded = ['id'];

    public function proposal()
    {
        return $this->belongsTo(Proposal::class, 'proposal_id', 'id');
    }

    public function status()
    {
        return $this->belongsTo(StatusTJSL::class, 'status_id', 'id');
    }

    public function covenantDetails()
    {
        return $this->hasMany(CovenantDetails::class, 'covenant_id', 'id');
    }

    public function creator()
    {
        return $this->belongsTo(User::class, 'created_by', 'id');

    }
}
