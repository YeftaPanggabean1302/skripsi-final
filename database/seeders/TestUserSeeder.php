<?php

namespace Database\Seeders;

use App\Domain\IAM\Models\User;
use Illuminate\Database\Seeder;

class TestUserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        User::factory(99)->create();
    }
}
