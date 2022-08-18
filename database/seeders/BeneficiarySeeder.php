<?php

namespace Database\Seeders;

use App\Domain\MasterData\Models\Beneficiary;
use Illuminate\Database\Seeder;

class BeneficiarySeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        Beneficiary::factory(20)->create();
    }
}
