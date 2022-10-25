<?php

namespace Database\Factories;

use App\Domain\IAM\Models\Role;
use App\Domain\IAM\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

class UserFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var string
     */
    protected $model = User::class;

    /**
     * Define the model's default state.
     *
     * @return array
     */
    public function definition(): array
    {
        return [
            'name' => $this->faker->name,
            'email' => $this->faker->companyEmail,
            'email_verified_at' => now(),
            'remember_token' => Str::random(10),
            'role_id' => Role::inRandomOrder()->first()->id,
            'username' => $this->faker->userName,
            'division' => $this->faker->jobTitle,
            'whatsapp_number' => '082139405016',
            'is_active' => 1,
        ];
    }
}
