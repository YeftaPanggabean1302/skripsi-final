<?php

namespace App\Domain\Common\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class MaxFlowEmployeePosition2 extends Model
{
    use HasFactory;

    protected $connection = 'maxflow';

    protected $table = 'General_Master_Employee_Position2';
}
