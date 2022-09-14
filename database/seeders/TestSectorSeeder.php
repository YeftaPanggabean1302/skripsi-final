<?php

namespace Database\Seeders;

use App\Domain\MasterData\Models\Sector;
use Illuminate\Database\Seeder;

class TestSectorSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        Sector::withoutEvents(function () {
            Sector::factory(13)->create();
        });
    }
}
