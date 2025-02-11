<?php

namespace App\Domain\PUMK\MasterData\Models;

use App\Domain\IAM\Models\User;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use OwenIt\Auditing\Auditable as AuditingAuditable;
use OwenIt\Auditing\Contracts\Auditable;

class ApprovalStatus extends Model implements Auditable
{
    use SoftDeletes;
    use HasFactory;
    use AuditingAuditable;

    protected $table = 'approvals_pumk';

    protected $guarded = ['id'];

    protected $casts = [
        'approval_date' => 'date:Y-m-d',
    ];

    public function requestable()
    {
        return $this->morphTo();
    }

    public function approver()
    {
        return $this->belongsTo(Approver::class, 'approver_pumk_id');
    }

    public function approvalUser()
    {
        return $this->belongsTo(User::class, 'approval_by_user_pumk_id');
    }

    public function approvalStatus()
    {
        return $this->belongsTo(ApprovalStatus::class, 'approval_status_pumk_id');
    }

    public function requestStatus()
    {
        return $this->belongsTo(RequestStatus::class, 'request_status_pumk_id');
    }

    public function requesterUser()
    {
        return $this->belongsTo(User::class, 'requester_user_pumk_id');
    }
}
