<?php

namespace Database\Seeders;

use App\Domain\IAM\Models\User;
use Illuminate\Database\Seeder;

class UpdatePasswordForAllUsersSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run(): void
    {
        User::chunk(20, function ($users) {
            foreach ($users as $user) {
                $user->update([
                    'password' => bcrypt('admin123')
                ]);
            }
        });
    }
}
