<?php

namespace Database\Factories;

use App\Domain\MasterData\Enums\StakeholderTitleEnum;
use App\Domain\MasterData\Models\Stakeholder;
use Illuminate\Database\Eloquent\Factories\Factory;

class StakeholderFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var string|null
     */
    protected $model = Stakeholder::class;

    /**
     * Define the model's default state.
     *
     * @return array
     */
    public function definition(): array
    {
        return [
            'proposer' => $this->faker->name,
            'department' => $this->faker->jobTitle,
            'institution' => $this->faker->company,
            'email1' => $this->faker->freeEmail,
            'title' => $this->faker->randomElement(StakeholderTitleEnum::getValues()),
            'name' => $this->faker->name,
            'address' => $this->faker->address,
            'scr_division' => 'DSP',
            'stakeholder_group' => 'TJSL',
            'mobile' => $this->faker->phoneNumber,
            'phone1' => $this->faker->phoneNumber,
            'fax1' => $this->faker->phoneNumber,
            'is_active' => true,
            'created_at' => now(),
            'created_by' => 1,
            'updated_at' => now(),
            'updated_by' => 1,
        ];
    }
}
