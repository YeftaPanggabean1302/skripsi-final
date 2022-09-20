<?php

namespace Database\Factories;

use App\Domain\Proposal\Enums\ConditionType;
use App\Domain\Proposal\Models\Survey;
use Illuminate\Database\Eloquent\Factories\Factory;

class SurveyFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var string|null
     */
    protected $model = Survey::class;

    /**
     * Define the model's default state.
     *
     * @return array
     */
    public function definition(): array
    {
        return [
            'condition' => $this->faker->randomElement(ConditionType::getValues()),
            'created_by' => 1,
            'updated_by' => 1,
        ];
    }
}
