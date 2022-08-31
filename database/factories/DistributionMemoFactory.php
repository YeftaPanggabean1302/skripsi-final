<?php

namespace Database\Factories;

use App\Domain\Proposal\Enums\DistributionMemoStatus;
use App\Domain\Proposal\Models\DistributionMemo;
use Illuminate\Database\Eloquent\Factories\Factory;

class DistributionMemoFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var string|null
     */
    protected $model = DistributionMemo::class;

    /**
     * Define the model's default state.
     *
     * @return array
     */
    public function definition()
    {
        return [
            'memo_number' => $this->faker->randomNumber(3) . "SMI/DU/DSP/". rand(1, 20),
            'batch' => "Memo" . $this->faker->numberBetween(0, 100),
            'year' => $this->faker->year(),
            'total' => 0,
            'description' => $this->faker->sentence(),
            'commitment' => 0,
            'status' => DistributionMemoStatus::DRAFT,
            'created_by' => 1,
            'updated_by' => 1
        ];
    }
}
