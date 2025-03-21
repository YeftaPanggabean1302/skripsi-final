<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class CovenantPumkSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $this->call([
            ModulesPumkSedeer::class,
            RequestStatusesPumkSeeder::class,
            ApprovalStatusesPumkSeeder::class,
            RuleTypesSeeder::class,
            RulesPumkSeeder::class,
        ]);
    }
}
