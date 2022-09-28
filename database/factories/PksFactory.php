<?php

namespace Database\Factories;

use App\Domain\Proposal\Models\Proposal;
use App\Domain\Transaction\Enums\DraftPksStatusEnum;
use App\Domain\Transaction\Models\Pks;
use Illuminate\Database\Eloquent\Factories\Factory;

class PksFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var string|null
     */
    protected $model = Pks::class;

    /**
     * Define the model's default state.
     *
     * @return array
     */
    public function definition(): array
    {
        $status = $this->faker->randomElement(DraftPksStatusEnum::getValues());

        return [
            'proposal_id' => Proposal::inRandomOrder()->first()->id,
            'pks_number' => $this->faker->randomNumber() . '/PKS/TJSL/2022',
            'description' => $this->faker->text(),
            'status' => $status,
            'created_at' => now(),
            'created_by' => 1,
            'updated_at' => now(),
            'updated_by' => 1,
        ];
    }
}
