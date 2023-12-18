<?php

namespace Database\Seeders;

use App\Domain\IAM\Models\Role;
use App\Domain\IAM\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class UserSeeder extends Seeder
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
            'email' => 'superadmin@gmail.com',
        ], [
            'name' => 'Super Admin',
            'email_verified_at' => now(),
            'remember_token' => Str::random(10),
            'role_id' => $role->id,
            'username' => 'admin',
            'is_active' => true,
            'password' => bcrypt('admin123'),
        ]);
    }
}
