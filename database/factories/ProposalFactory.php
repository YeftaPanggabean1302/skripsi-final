<?php

namespace Database\Factories;

use App\Domain\MasterData\Enums\ProposalPhaseType;
use Illuminate\Database\Eloquent\Factories\Factory;
use App\Domain\MasterData\Enums\ProposalType;
use App\Domain\MasterData\Models\Location;
use App\Domain\MasterData\Models\Proposal;
use App\Domain\MasterData\Models\Sector;

class ProposalFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var string|null
     */
    protected $model = Proposal::class;

    /**
     * Define the model's default state.
     *
     * @return array
     */
    public function definition()
    {
        return [
            'proposal_number' => $this->faker->randomNumber(3, false) . "/sector/TJSL/SMI/0" . rand(1, 9) . "/" . rand(1989, 2022),
            'title' => $this->faker->word(),
            'type' => $this->faker->randomElement(ProposalType::getValues()),
            'sector_id' => Sector::inRandomOrder()->first()->id,
            'location_id' => Location::inRandomOrder()->first()->id,
            'number_of_beneficary' => rand(20, 90),
            'proposed_budget' => (float) $this->faker->randomNumber(8, true),
            'approved_budget' => (float) $this->faker->randomNumber(8, true),
            'description' => $this->faker->sentence(rand(10, 20)),
            'phase' => $this->faker->randomElement(ProposalPhaseType::getValues()),
            'is_rejected' => rand(0, 1),
            'need_a_survey' => rand(0, 1),
            'created_at' => now(),
            'created_by' => 1,
            'updated_at' => now(),
            'updated_by' => 1,
            // TODO: masukkan random id jika tabel sudah tersedia
            'stakeholder_id' => null,
            'beneficiary_id' => null,
        ];
    }
}
