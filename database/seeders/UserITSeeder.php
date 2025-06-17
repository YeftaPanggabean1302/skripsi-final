<?php

namespace Database\Seeders;

use App\Domain\IAM\Models\Role;
use App\Domain\IAM\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class UserITSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $role = Role::whereName('Staff DAA')->first();

        User::updateOrCreate([
            'email' => 'staff_daa@gmail.com',
        ], [
            'name' => 'Staff DAA',
            'email_verified_at' => now(),
            'remember_token' => Str::random(10),
            'role_id' => $role->id,
            'username' => 'staff_daa',
            'is_active' => true,
            'password' => bcrypt('staffdaa123'),
        ]);
    }
}
