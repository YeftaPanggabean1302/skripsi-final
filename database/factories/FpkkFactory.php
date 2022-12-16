<?php

namespace Database\Factories;

use App\Domain\Proposal\Enums\FpkkBudgetThreshold;
use App\Domain\Proposal\Models\Fpkk;
use App\Domain\Proposal\Models\Proposal;
use App\Domain\Proposal\Enums\ProposalType;
use App\Domain\Proposal\Enums\ProposalStatus;
use App\Domain\Proposal\Models\ProposalDistributionMemo;
use Illuminate\Database\Eloquent\Factories\Factory;

class FpkkFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var string|null
     */
    protected $model = Fpkk::class;

    /**
     * Define the model's default state.
     *
     * @return array
     */
    public function definition(): array
    {
        $smiShareProposalIds = Proposal::where([['type', ProposalType::SMI_SHARE], ['phase', ProposalStatus::DONE]])
            ->pluck('id')
            ->toArray();

        return [
            'proposal_id' => $this->faker->randomElement($smiShareProposalIds),
            'fpkk_number' => $this->faker->randomNumber() . '/FPKK/SMI BERBAGI/2022',
            'fpkk_type' => 1,
            'allocated_budget' => FpkkBudgetThreshold::FIFTY_MILLION,
            'implementation_start_date' => $this->faker->date(),
            'implementation_end_date' => $this->faker->date(),
            'activity_name' => $this->faker->sentence(1),
            'activity_description' => $this->faker->sentence(5),
            'status' => ProposalStatus::DRAFT,
            'created_at' => now(),
            'created_by' => 1,
            'updated_at' => now(),
            'updated_by' => 1,
        ];
    }
}
