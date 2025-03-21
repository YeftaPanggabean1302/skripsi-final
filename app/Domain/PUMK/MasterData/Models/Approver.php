<?php

namespace App\Domain\PUMK\MasterData\Models;

use App\Domain\IAM\Models\Role;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use OwenIt\Auditing\Auditable as AuditingAuditable;
use OwenIt\Auditing\Contracts\Auditable;

class Approver extends Model implements Auditable
{
    use SoftDeletes;
    use HasFactory;
    use AuditingAuditable;

    protected $table = 'approvers_pumk';

    protected $guarded = ['id'];

    public function rule()
    {
        return $this->belongsTo(Rule::class, 'rule_pumk_id', 'id');
    }

    public function role()
    {
        return $this->belongsTo(Role::class, 'role_id');
    }

    public function requestStatus()
    {
        return $this->belongsTo(RequestStatus::class, 'request_status_pumk_id');
    }

    public function nextRequestStatus()
    {
        return $this->belongsTo(RequestStatus::class, 'next_request_status_pumk_id');
    }

    public function approval()
    {
        return $this->hasOne(Approval::class);
    }

    public function approvals()
    {
        return $this->hasMany(Approval::class);
    }
}
