<?php

namespace Database\Seeders;

use App\Domain\IAM\Models\Role;
use App\Domain\IAM\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class PrivateUserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $role = Role::whereName('Super Admin')->first();

        User::updateOrCreate([
            'username' => 'staff5',
        ], [
            'name' => 'Staff5',
            'email' => 'staff5@ptsmi.co.id',
            'email_verified_at' => now(),
            'remember_token' => Str::random(10),
            'role_id' => $role->id,
            'is_active' => true,
        ]);
    }
}
