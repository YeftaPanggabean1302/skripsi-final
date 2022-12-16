<?php

namespace App\Domain\IAM\Applications;

use App\Domain\IAM\Models\User;
use App\Domain\IAM\Services\UserService;
use App\Http\Requests\IAM\User\UserCreateRequest;
use App\Http\Requests\IAM\User\UserUpdateRequest;
use Illuminate\Database\Eloquent\Collection;

class UserCrudApplication
{
    public function __construct(protected UserService $userService)
    {
    }

    /**
     * Fungsi ini untuk mendapatkan detail pnegguna berdasarkan ID
     *
     * @param int $id
     * @return User
     */
    public function find(int $id): User
    {
        return $this->userService->findById($id);
    }

    /**
     * Fungsi ini untuk mendapatkan detail pnegguna berdasarkan ID
     *
     * @param int $role
     * @return Collection
     */
    public function findRole(int $role): Collection
    {
        return $this->userService->findByRole($role);
    }

    /**
     * Fungsi ini untuk mendapatkan semua data pengguna
     *
     * @return Collection
     */
    public function getAll(): Collection
    {
        return $this->userService->findAll();
    }

    /**
     * Fungsi ini menyimpan data pengguna baru
     *
     * @param UserCreateRequest $request
     * @return void
     */
    public function create(UserCreateRequest $request): void
    {
        $user = new User();
        $user->fill([
            ...$request->validated(),
            'role_id' => $request->roleId,
            'is_active' => $request->isActive,
        ]);
        $this->userService->create($user);
    }

    /**
     * Fungsi ini untuk mengupdate data pengguna
     *
     * @param int $id
     * @param UserUpdateRequest $request
     * @return void
     */
    public function update(int $id, UserUpdateRequest $request): void
    {
        $user = $this->find($id);
        $user->fill([...$request->validated(), 'role_id' => $request->roleId, 'is_active' => $request->isActive]);
        $this->userService->update($user);
    }

    /**
     * Fungsi ini untuk menghapus data pengguna
     *
     * @param int $id
     * @return void
     */
    public function delete(int $id): void
    {
        $this->userService->delete($id);
    }
}
