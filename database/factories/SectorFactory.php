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
    public function definition(): array
    {
        return [
            'name' => $this->faker->city,
            'description' => $this->faker->paragraph(rand(1, 3)),
            'year' => $this->faker->numberBetween(date('Y') - 1, date('Y')),
            'budget_amount' => (float) $this->faker->numberBetween(1000000000, 5000000000),
            'is_active' => true,
            'created_by' => 1,
            'created_at' => now(),
            'updated_by' => 1,
            'updated_at' => now(),
        ];
    }
}
