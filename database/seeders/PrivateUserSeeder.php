<?php

namespace Database\Seeders;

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
        User::updateOrCreate([
            'username' => 'staff5',
        ], [
            'name' => 'Staff5',
            'email' => 'staff5@ptsmi.co.id',
            'email_verified_at' => now(),
            'remember_token' => Str::random(10),
            'role_id' => 1,
            'is_active' => true,
        ]);
    }
}
