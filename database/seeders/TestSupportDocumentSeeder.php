<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Domain\MasterData\Models\SupportDocument;

class TestSupportDocumentSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        SupportDocument::withoutEvents(function () {
            SupportDocument::factory(20)->create();
    });
    }
}
