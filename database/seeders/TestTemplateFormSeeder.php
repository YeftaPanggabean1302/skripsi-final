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
            TemplateForm::factory(23)->hasAttachment()->create();
        });
    }
}
