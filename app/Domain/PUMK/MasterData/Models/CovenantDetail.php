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

    public function approvals()
    {
        return $this->morphMany(Approval::class, 'requestable');
    }

    public function attachments(): \Illuminate\Database\Eloquent\Relations\MorphMany
    {
        return $this->morphMany(Attachment::class, 'attachmentable', 'module_type', 'module_id')
            ->orderByDesc('id');
    }
}
