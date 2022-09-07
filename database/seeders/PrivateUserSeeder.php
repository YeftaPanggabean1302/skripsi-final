<?php

namespace Database\Seeders;

use App\Domain\IAM\Models\User;
use Illuminate\Database\Seeder;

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
            'is_active' => true,
            'role_id' => 1
        ]);
    }
}
