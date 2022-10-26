<?php

namespace App\Domain\IAM\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

class User extends Authenticatable
{
    use HasFactory;
    use Notifiable;
    use SoftDeletes;

    /**
     * The attributes that are mass assignable.
     *
     * @var array
     */
    protected $fillable = [
        'name',
        'email',
        'password',
        'role_id',
        'username',
        'division',
        'is_active',
        'phone_numbers',
        'whatsapp_number',
    ];

    /**
     * The attributes that should be hidden for arrays.
     *
     * @var array
     */
    protected $hidden = [
        'password', 'remember_token',
    ];

    /**
     * The attributes that should be cast to native types.
     *
     * @var array
     */
    protected $casts = [
        'email_verified_at' => 'datetime',
        'is_active' => 'boolean'
    ];

    /**
     * Relasi many-to-one ke tabel roles
     *
     * @return BelongsTo
     */
    public function role(): BelongsTo
    {
        return $this->belongsTo(Role::class);
    }

    /**
     * Scope query untuk data user yang aktif saja
     *
     * @param Builder $query
     * @return Builder
     */
    public function scopeActive(Builder $query): Builder
    {
        return $query->where('is_active', true);
    }

    /**
     * Check permission user has exists
     *
     * @param string $permission
     * @return boolean
     */
    public function hasPermissionTo(string $permission): bool
    {
        return $this->role->permissions()->where('key', $permission)->exists();
    }

    /**
     * Scope query get users has priviledge approved
     *
     * @param Builder $query
     * @return Builder
     */
    public function scopeHasPriviledgeApproved(Builder $query): Builder
    {
        return $query->with('role.permissions')
            ->whereHas('role.permissions', function ($query) {
                $query
                    ->where('key', 'like', "%keputusan%")
                    ->orWhere('key', 'like', "%persetujuan%");
            })
            ->has('role.permissions')
            ->orderBy('name');
    }

    /**
     * Scope query get users by role name
     *
     * @param Builder $query
     * @param string|array $role_name
     * @return Builder
     */
    public function scopeHasRoleName(Builder $query, string|array $role_name): Builder
    {
        return $query->with('role')
            ->when(is_array($role_name), function (Builder $query) use ($role_name) {
                return $query->whereHas('role', fn (Builder $query) => $query->whereIn('name', $role_name));
            }, function (Builder $query) use ($role_name) {
                return $query->whereHas('role', fn (Builder $query) => $query->whereName($role_name));
            });
    }
}
