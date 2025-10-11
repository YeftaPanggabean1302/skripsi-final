<?php

namespace App\Domain\Common\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class MaxFlowUser extends Model
{
    use HasFactory;

    protected $connection = 'maxflow';

    protected $table = 'General_Master_Employee';

    public function positions()
    {
        return $this->belongsTo(MaxFlowEmployeePosition::class, 'Employee_ID', 'Employee_ID');
    }
}
