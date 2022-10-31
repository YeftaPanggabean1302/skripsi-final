<?php

namespace Database\Factories;

use App\Domain\MasterData\Models\Headcount;
use Illuminate\Database\Eloquent\Factories\Factory;

class HeadcountFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var string|null
     */
    protected $model = Headcount::class;

    /**
     * Define the model's default state.
     *
     * @return array
     */
    public function definition(): array
    {
        return [
            'headcount_load' => 'Test Headcount ' . now()->year,
            'available_budget' => 50000000000,
            'year' => now()->year,
            'created_at' => now(),
            'created_by' => 1,
            'updated_at' => now(),
            'updated_by' => 1
        ];
    }
}
