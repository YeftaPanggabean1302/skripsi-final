<?php

namespace Database\Seeders;

use App\Domain\MasterData\Models\Beneficiary;
use Illuminate\Database\Seeder;

class TestBeneficiarySeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        Beneficiary::withoutEvents(function () {
                Beneficiary::factory(20)->create();
        });
    }
}
