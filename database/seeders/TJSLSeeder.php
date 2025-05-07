<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class TJSLSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $this->call([
            WilayahTJSL::class,
            KriteriaTJSL::class,
            StatusTJSL::class,
            TemaTJSLSeeder::class,
        ]);
    }
}
