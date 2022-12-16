<?php

namespace Database\Seeders;

use App\Domain\MasterData\Enums\TemplateFormNameType;
use App\Domain\MasterData\Models\TemplateForm;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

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
            $template_form_names = TemplateFormNameType::getValues();

            for ($i = 0; $i < count($template_form_names); $i++) {
                TemplateForm::factory()->setName($template_form_names[$i])
                    ->hasAttachments(1, [
                        'upload_file' => 'template-forms/' . Str::random(5) . '_Ref1' . '_' . time() . '.docx',
                    ])
                    ->create();
            }
        });
    }
}
