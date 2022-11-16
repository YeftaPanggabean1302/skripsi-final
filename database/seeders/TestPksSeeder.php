<?php

namespace Database\Seeders;

use App\Domain\Transaction\Enums\LegalReviewStatus;
use App\Domain\Transaction\Enums\PksStatusEnum;
use App\Domain\Transaction\Models\Pks;
use Illuminate\Database\Seeder;

class TestPksSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        Pks::withoutEvents(function () {
            Pks::whereStatus(LegalReviewStatus::PROCESS_UPDATE_PKS)->update([
                'status' => PksStatusEnum::PKS_APPROVED,
            ]);
        });
    }
}
