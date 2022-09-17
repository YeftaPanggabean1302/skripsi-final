<?php

namespace Database\Factories;

use App\Domain\Proposal\Enums\HandoverMethod;
use App\Domain\Proposal\Enums\HandoverType;
use App\Domain\Proposal\Models\Assessment;
use Illuminate\Database\Eloquent\Factories\Factory;

class AssessmentFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var string|null
     */
    protected $model = Assessment::class;

    /**
     * Define the model's default state.
     *
     * @return array
     */
    public function definition(): array
    {
        $handover_type = $this->faker->randomElement(HandoverType::getValues());

        return [
            'handover_type' => $handover_type,
            'handover_method' => $this->faker->randomElement(HandoverMethod::getValues()),
            'stage_percentage' => $handover_type === HandoverType::TERMIN
                ? "{$this->faker->numberBetween(1, 30)},{$this->faker->numberBetween(31, 60)},{$this->faker->numberBetween(61, 100)}"
                : null,
            'created_by' => 1,
            'updated_by' => 1,
        ];
    }
}
