<?php

namespace Database\Seeders;

use App\Domain\Proposal\Models\Fpkk;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class TestFpkkSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        Fpkk::withoutEvents(function () {
            Fpkk::factory(10)
                ->hasAttachments([
                    'upload_file' => 'fpkk/' . Str::random(5) . '_Ref1' . '_' . time() . '.docx',
                ])
                ->create();
        });
    }
}
