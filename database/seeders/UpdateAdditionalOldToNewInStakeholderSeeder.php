<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Shareds\GenerateAdditionalField;
use App\Domain\MasterData\Models\Stakeholder;
use App\Domain\MasterData\Models\ShermaStakeholder;
use App\Domain\MasterData\Enums\StakeholderTitleEnum;
use App\Domain\MasterData\Models\ShermaGroupStakeholder;

class UpdateAdditionalOldToNewInStakeholderSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $groupShermaStakeholders = ShermaGroupStakeholder::with('shermaStakeholders')->onyTjsl()->get();
        $groupShermaStakeholders->map(function (ShermaGroupStakeholder $group) {
            $group->shermaStakeholders->map(function (ShermaStakeholder $shermaStakeHolder) {
                $stakeholder = Stakeholder::where('sherma_stakeholder_id', $shermaStakeHolder->id)->first();
                if ($stakeholder) {
                    $arrays = [
                        'position' => $stakeholder->department,
                        'phone_number' => $stakeholder->mobile,
                        'email' => $stakeholder->email1,
                        'additional' => json_encode($this->additionalFields($stakeholder)),
                        'name' => $stakeholder->proposer,
                        'scr_division' => $stakeholder->scr_division,
                    ];

                    $shermaStakeHolder->fill($arrays);
                    $shermaStakeHolder->update();
                }
            });
        });
    }

    private function additionalFields(Stakeholder $stakeholder): array
    {
        return [
            (new GenerateAdditionalField('Title', 'radio_button'))
                ->required()
                ->options(StakeholderTitleEnum::additionalField())
                ->tooltip('Bapak/Ibu/Mr./Mrs./Ms.')
                ->value($stakeholder->title)
                ->render(),

            (new GenerateAdditionalField('Institusi'))
                ->subType('free_text')
                ->tooltip('Silakan input nama perusahaan atau institusi Stakeholder')
                ->value($stakeholder->institution)
                ->render(),

            (new GenerateAdditionalField('Direktorat'))
                ->subType('free_text')
                ->tooltip('Silakan input nama direktorat Stakeholder')
                ->value($stakeholder->directorate)
                ->render(),

            (new GenerateAdditionalField('Alamat', 'paragraph'))
                ->tooltip('Silakan input alamat perusahaan atau institusi Stakeholder')
                ->value($stakeholder->address)
                ->render(),

            (new GenerateAdditionalField('PIC/CP'))
                ->subType('free_text')
                ->tooltip('Silakan input nama Person In Charge atau Contact Person Stakeholder')
                ->value($stakeholder->name)
                ->render(),
        ];
    }
}
