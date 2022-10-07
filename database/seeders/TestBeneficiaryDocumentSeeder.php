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
            BeneficiaryDocument::factory(50)->hasAttachments(rand(1, 5))->create();
        });
    }
}
