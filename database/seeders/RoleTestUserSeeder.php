<?php

namespace Database\Seeders;

use App\Domain\IAM\Models\Role;
use App\Domain\IAM\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class RoleTestUserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $testUsers = [
            [
                'role' => 'PIC DH',
                'email' => 'pic@ptsmi.co.id',
                'name' => 'PIC TJSL Test',
                'username' => 'pic_tjsl',
            ],
            [
                'role' => 'Team Leader DH',
                'email' => 'teamleader@ptsmi.co.id',
                'name' => 'Team Leader TJSL Test',
                'username' => 'tl_tjsl',
            ],
            [
                'role' => 'Staff DAA',
                'email' => 'keuangan@ptsmi.co.id',
                'name' => 'Finance TJSL Test',
                'username' => 'finance_tjsl',
            ],
            [
                'role' => 'Kepala Divisi DH',
                'email' => 'manajemen@ptsmi.co.id',
                'name' => 'Manajemen TJSL Test',
                'username' => 'manajemen_tjsl',
            ],
        ];

        foreach ($testUsers as $userData) {
            $role = Role::where('name', $userData['role'])->first();

            if ($role) {
                User::updateOrCreate(
                    ['email' => $userData['email']],
                    [
                        'name' => $userData['name'],
                        'username' => $userData['username'],
                        'password' => Hash::make('admin123'),
                        'role_id' => $role->id,
                        'email_verified_at' => now(),
                        'is_active' => true,
                        'remember_token' => Str::random(10),
                    ]
                );
            }
        }
    }
}
