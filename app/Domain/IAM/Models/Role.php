<?php

namespace App\Domain\IAM\Models;

use Illuminate\Database\Eloquent\Model;

class Role extends Model
{
    /**
     * The attributes that are mass assignable.
     *
     * @var array
     */
    protected $fillable = [
        'name', 'key'
    ];

    public function permissions() {
        return $this->belongsToMany(Permission::class, 'role_permissions', 'role_id');
    }
}
