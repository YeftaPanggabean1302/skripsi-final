<?php

namespace Database\Seeders;

use App\Domain\MasterData\Enums\TemplateFormNameType;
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
            $names = TemplateFormNameType::getValues();

            for ($i = 0; $i < count($names); $i++) {
                TemplateForm::factory()
                    ->state([
                        'name' => $names[$i]
                    ])
                    ->hasAttachments(rand(1, 5))
                    ->create();
            }
        });
    }
}
