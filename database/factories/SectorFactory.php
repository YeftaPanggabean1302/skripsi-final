<?php

namespace Database\Factories;

use App\Domain\MasterData\Models\Sector;
use Illuminate\Database\Eloquent\Factories\Factory;

class SectorFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var string|null
     */
    protected $model = Sector::class;

    /**
     * Define the model's default state.
     *
     * @return array
     */
    public function definition()
    {
        return [
            'name' => 'Sektor ' . $this->faker->randomNumber(),
            'description' => $this->faker->sentence(50),
            'year' => $this->faker->numberBetween(2019, 2022),
            'budget_amount' => $this->faker->numberBetween(1000000000, 5000000000),
            'is_active' => true,
            'created_by' => 1,
            'created_at' => now(),
            'updated_by' => 1,
            'updated_at' => now(),
        ];
    }
}
