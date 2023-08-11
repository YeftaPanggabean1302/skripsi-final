<?php

namespace Database\Seeders;

use App\Domain\MasterData\Enums\StakeholderTitleEnum;
use App\Domain\MasterData\Models\Stakeholder;
use Illuminate\Database\Seeder;

class UpdateTitleInStakeholderSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        Stakeholder::withoutEvents(function () {
            $stakeholders = Stakeholder::all();

            foreach ($stakeholders as $stakeholder) {
                if ($stakeholder->title === 'Mr') {
                    $stakeholder->title = StakeholderTitleEnum::MR;
                } elseif ($stakeholder->title === 'Ms') {
                    $stakeholder->title = StakeholderTitleEnum::MS;
                } elseif ($stakeholder->title === 'Mrs') {
                    $stakeholder->title = StakeholderTitleEnum::MRS;
                }

                $stakeholder->save();
            }
        });
    }
}
