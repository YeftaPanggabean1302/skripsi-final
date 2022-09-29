<?php

namespace Database\Seeders;

use App\Domain\Monitoring\Models\ProgramMonitoring;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class TestProgramMonitoringSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        ProgramMonitoring::withoutEvents(function () {
            ProgramMonitoring::factory(50)->hasAttachments([
                'upload_file' => 'program-monitorings/' . Str::random(5) . '_Ref1' . '_' . time() . '.pdf',
            ])->create();
        });
    }
}
