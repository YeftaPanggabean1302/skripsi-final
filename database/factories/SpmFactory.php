<?php

namespace Database\Factories;

use App\Domain\Proposal\Models\Fpkk;
use App\Domain\Transaction\Models\Spm;
use App\Domain\MasterData\Models\Headcount;
use App\Domain\Proposal\Enums\ProposalStatus;
use App\Domain\Proposal\Enums\FpkkBudgetThreshold;
use Illuminate\Database\Eloquent\Factories\Factory;

class SpmFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var string|null
     */
    protected $model = Spm::class;

    /**
     * Define the model's default state.
     *
     * @return array
     */
    public function definition(): array
    {
        $headcount = Headcount::where('year', now()->year)->first();

        $fpkk = Fpkk::first();

        $fpkk->update([
            'status' => ProposalStatus::DONE,
            'headcount_id' => $headcount->id,
            'headcount_status' => ProposalStatus::DONE,
            'is_proposal_selectable' => false,
        ]);

        return [
            'proposal_id' => $fpkk->id,
            'spm_number' => $this->faker->randomNumber() . '/SPM/PUM/2022',
            'spm_type' => 1,
            'beneficiary_name' => $this->faker->name,
            'payment_amount' => FpkkBudgetThreshold::FIFTY_MILLION,
            'payment_type' => $this->faker->randomElement(['Tunai', 'Transfer']),
            'status' => ProposalStatus::DRAFT,
            'created_at' => now(),
            'created_by' => 1,
            'updated_at' => now(),
            'updated_by' => 1,
        ];
    }
}
