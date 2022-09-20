<?php

namespace Database\Seeders;

use App\Domain\MasterData\Models\Stakeholder;
use Illuminate\Database\Seeder;

class TestStakeholderSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        Stakeholder::withoutEvents(function () {
            Stakeholder::factory(13)->create();
        });
    }
}
