<?php

namespace Database\Seeders;

use App\Domain\Whatsapp\Models\WhatsappTemplate;
use Illuminate\Database\Seeder;

class WhatsappTemplateSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $datas = [
            [
                'namespace' => '8da88d6b_2918_4602_b705_b898031df66f',
                'name' => 'exam_tjsl',
            ],
        ];

        foreach ($datas as $data) {
            WhatsappTemplate::updateOrCreate([
                'namespace' => $data['namespace'],
                'name' => $data['name'],
            ], [
                'created_at' => now(),
                'created_by' => 1,
                'updated_at' => now(),
                'updated_by' => 1,
            ]);
        }
    }
}
