<?php

namespace Database\Factories;

use App\Domain\Notification\Enums\ReminderEvery;
use App\Domain\Notification\Enums\ReminderName;
use App\Domain\Notification\Models\Reminder;
use Illuminate\Database\Eloquent\Factories\Factory;

class ReminderFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var string|null
     */
    protected $model = Reminder::class;

    /**
     * Define the model's default state.
     *
     * @return array
     */
    public function definition()
    {
        return [
            'name' => $this->faker->randomElement(ReminderName::getValues()),
            'duration_day' => rand(1, 9),
            'remind_day' => rand(1, 9),
            'is_repeat' => rand(0, 1),
            'every' => $this->faker->randomElement(ReminderEvery::getValues()),
            'is_active' => 1,
            'created_at' => now(),
            'created_by' => 1,
            'updated_at' => now(),
            'updated_by' => 1,
        ];
    }
}
