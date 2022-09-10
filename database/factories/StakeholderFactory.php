<?php

namespace Database\Factories;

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
            'scr' => $this->faker->word,
            'email1' => $this->faker->email,
            'email2' => $this->faker->email,
            'email3' => $this->faker->email,
            'email4' => $this->faker->email,
            'title' => $this->faker->title,
            'name' => $this->faker->name,
            'institution' => $this->faker->word,
            'directorate' => $this->faker->word,
            'address' => $this->faker->address,
            'scr_division' => $this->faker->word,
            'stakeholder_group' => $this->faker->word,
            'phone1' => $this->faker->phoneNumber,
            'phone2' => $this->faker->phoneNumber,
            'phone3' => $this->faker->phoneNumber,
            'phone4' => $this->faker->phoneNumber,
            'mobile' => $this->faker->phoneNumber,
            'fax1' => $this->faker->phoneNumber,
            'fax2' => $this->faker->phoneNumber,
            'is_active' => true,
            'created_at' => now(),
            'created_by' => 1,
            'updated_at' => now(),
            'updated_by' => 1,
        ];
    }
}
