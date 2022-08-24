<?php

namespace Database\Seeders;

use App\Domain\Proposal\Models\DistributionMemo;
use Illuminate\Database\Seeder;

class TestDistributionMemoSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        DistributionMemo::withoutEvents(function () {
            DistributionMemo::factory(10)->create();
        });
    }
}
