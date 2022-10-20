<?php

namespace Database\Factories;

use App\Domain\Monitoring\Models\ProgramMonitoring;
use App\Domain\Proposal\Models\Proposal;
use Illuminate\Database\Eloquent\Factories\Factory;

class ProgramMonitoringFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var string|null
     */
    protected $model = ProgramMonitoring::class;

    /**
     * Define the model's default state.
     *
     * @return array
     */
    public function definition(): array
    {
        return [
            'proposal_id' => Proposal::inRandomOrder()->first()->id,
            'progress' => $this->faker->numberBetween(1, 100),
            'created_at' => now(),
            'created_by' => 1,
            'updated_at' => now(),
            'updated_by' => 1,
        ];
    }
}
