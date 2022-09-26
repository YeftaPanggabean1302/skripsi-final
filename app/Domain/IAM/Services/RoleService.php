<?php

namespace App\Domain\IAM\Services;

use App\Domain\IAM\Models\Role;
use App\Shareds\BaseService;

class RoleService extends BaseService
{
    public $with = [
        'permissions'
    ];

    public function __construct(private readonly Role $role)
    {
        parent::__construct($role);
    }

    /**
     * Fungsi ini untuk menampilkan data component select options
     *
     * @return array
     */
    public function toSelectOptions(): array
    {
        return $this->findAll()
            ->map(function ($role) {
                return [
                    'value' => $role->id,
                    'label' => $role->name,
                ];
            })
            ->toArray();
    }

    /**
     * Mendapatkan data berdasarkan `key`
     *
     * @param string $key
     * @return Role
     */
    public function findByKey(string $key): Role
    {
        return $this->role->where('key', $key)->firstOrFail();
    }

    /**
     * Mendapatkan data berdasarkan `name`
     *
     * @param string $name
     * @return Role
     */
    public function findByName(string $name): Role
    {
        return $this->role->where('name', $name)->firstOrFail();
    }
}
