<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Str;
use App\Domain\IAM\Models\Role;
use App\Domain\IAM\Models\User;

class PumkTestUsers extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        // Define the roles and their corresponding user data
        $roles = [
            'Super Admin' => [
                'email' => 'superadmin@gmail.com',
                'name' => 'Super Admin',
                'username' => 'admin',
                'password' => 'admin123',
            ],
            'Staff TJSL' => [
                'email' => 'staff.tjs@gmail.com',
                'name' => 'Staff TJSL',
                'username' => 'staff_tjsl',
                'password' => 'staff123',
            ],
            'Koordinator TJSL' => [
                'email' => 'koordinator.tjs@gmail.com',
                'name' => 'Koordinator TJSL',
                'username' => 'koordinator_tjsl',
                'password' => 'koordinator123',
            ],
            'Kepala Fungsi TJSL' => [
                'email' => 'kepala.fungsi.tjs@gmail.com',
                'name' => 'Kepala Fungsi TJSL',
                'username' => 'kepala_fungsi_tjsl',
                'password' => 'kepala123',
            ],
        ];

        // Loop through each role and create or update the user
        foreach ($roles as $roleName => $userData) {
            $role = Role::where('name', $roleName)->first();

            if ($role) {
                User::updateOrCreate(
                    ['email' => $userData['email']],
                    [
                        'name' => $userData['name'],
                        'email_verified_at' => now(),
                        'remember_token' => Str::random(10),
                        'role_id' => $role->id,
                        'username' => $userData['username'],
                        'is_active' => true,
                        'password' => bcrypt($userData['password']),
                    ]
                );
            }
        }
    }
}
