<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Domain\MasterData\Models\Headcount;

class TestHeadcountSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        Headcount::withoutEvents(function () {
            Headcount::factory(1)->create();
        });
    }
}
