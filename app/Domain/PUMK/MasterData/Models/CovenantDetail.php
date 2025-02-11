<?php

namespace App\Domain\PUMK\MasterData\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use OwenIt\Auditing\Auditable as AuditingAuditable;
use OwenIt\Auditing\Contracts\Auditable;

class CovenantDetail extends Model implements Auditable
{
    use SoftDeletes;
    use HasFactory;
    use AuditingAuditable;

    protected $table = 'covenant_details_pumk';

    protected $guarded = ['id'];

    public function covenant()
    {
        return $this->belongsTo(Covenant::class, 'covenant_pumk_id', 'id');
    }
}
