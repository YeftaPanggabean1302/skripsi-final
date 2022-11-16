<?php

namespace Database\Seeders;

use Illuminate\Support\Str;
use Illuminate\Database\Seeder;
use App\Domain\Transaction\Models\Spm;

class TestSpmSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        Spm::withoutEvents(function () {
            Spm::factory(1)
                ->hasAttachments([
                    'upload_file' => 'Spm/' . Str::random(5) . '_Ref1' . '_' . time() . '.docx',
                ])
                ->create();
        });
    }
}
