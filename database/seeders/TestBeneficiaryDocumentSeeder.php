<?php

namespace Database\Seeders;

use App\Domain\MasterData\Models\BeneficiaryDocument;
use Illuminate\Database\Seeder;

class TestBeneficiaryDocumentSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        BeneficiaryDocument::withoutEvents(function () {
            for ($i = 1; $i <= 50; $i++) {
                BeneficiaryDocument::factory()->hasAttachments(rand(1, 5))->create();
            }
        });
    }
}
