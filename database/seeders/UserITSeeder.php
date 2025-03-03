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
        $role = Role::whereName('Divisi IT')->first();

        User::updateOrCreate([
            'email' => 'divisi_it@gmail.com',
        ], [
            'name' => 'Divisi IT',
            'email_verified_at' => now(),
            'remember_token' => Str::random(10),
            'role_id' => $role->id,
            'username' => 'divisi_it',
            'is_active' => true,
            'password' => bcrypt('divisiit123'),
        ]);
    }
}
