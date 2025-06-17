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
            'Team Leader DH' => [
                'email' => 'teamleaderpumk@ptsmi.co.id',
                'name' => 'Team Leader DH PUMK',
                'username' => 'tlpumk',
                'password' => 'tlpumk124',
            ],
            'Kepala Divisi DH' => [
                'email' => 'kepaladiv@ptsmi.co.id',
                'name' => 'Kepala Divisi DH PUMK',
                'username' => 'kepaladiv',
                'password' => 'kepaladiv124',
            ],
        ];

        // Loop through each role and create or update the user
        foreach ($roles as $roleName => $userData) {
            $role = Role::where('name', $roleName)->first();

            if ($role) {
                $user = User::where('email', $userData['email'])->first();
                if ($user) {
                    // Update existing user
                    $user->update([
                        'name' => $userData['name'],
                        'email_verified_at' => now(),
                        'remember_token' => Str::random(10),
                        'role_id' => $role->id,
                        'username' => $userData['username'],
                        'is_active' => true,
                        'password' => bcrypt($userData['password']),
                    ]);
                } else {
                    // Create new user
                    User::create([
                        'name' => $userData['name'],
                        'email' => $userData['email'],
                        'email_verified_at' => now(),
                        'remember_token' => Str::random(10),
                        'role_id' => $role->id,
                        'username' => $userData['username'],
                        'is_active' => true,
                        'password' => bcrypt($userData['password']),
                    ]);
                }
            }
        }
    }
}
