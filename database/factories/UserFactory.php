<?php

namespace Database\Factories;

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
        $number = $this->faker->unique()->randomNumber();
        return [
            'name' => 'User ' . $number,
            'email' => 'user' . $number . '@gmail.com',
            'email_verified_at' => now(),
            'remember_token' => Str::random(10),
            'role_id' => 2,
            'username' => 'user' . $number,
            'is_active' => 0,
        ];
    }
}
