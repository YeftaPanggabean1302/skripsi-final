<?php

namespace Database\Seeders;

use App\Domain\MasterData\Models\TemplateForm;
use Illuminate\Database\Seeder;

class TestTemplateFormSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        TemplateForm::withoutEvents(function () {
            for ($i = 1; $i <= 24; $i++) {
                TemplateForm::factory()->hasAttachments(rand(1, 5))->create();
            }
        });
    }
}
