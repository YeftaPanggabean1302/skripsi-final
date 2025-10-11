<?php

namespace App\Domain\Common\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class MaxFlowEmployeePosition extends Model
{
    use HasFactory;

    protected $connection = 'maxflow';

    protected $table = 'General_Mapping_Employee_Position';

    public function masterPosition() {
        return $this->belongsTo(MaxFlowMasterPosition::class, 'Position_ID', 'Position_ID');

    }
}
