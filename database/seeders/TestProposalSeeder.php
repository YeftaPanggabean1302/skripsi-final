<?php

namespace Database\Seeders;

use App\Domain\MasterData\Models\Proposal;
use Illuminate\Database\Seeder;

class TestProposalSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        Proposal::withoutEvents(function () {
            Proposal::factory(13)->create();
        });
    }
}
