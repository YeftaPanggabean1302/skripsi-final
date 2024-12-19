<?php

namespace App\Domain\PUMK\AuditTrail;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class AuditTrailModel extends Model
{
    use HasFactory;

    protected $table = "audits";
}
