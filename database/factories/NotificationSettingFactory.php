<?php

namespace Database\Factories;

use App\Domain\Notification\Enums\ModuleName;
use App\Domain\Notification\Enums\SubModuleName;
use App\Domain\Notification\Enums\TriggerStatus;
use App\Domain\Notification\Models\NotificationSetting;
use App\Domain\Notification\Models\Reminder;
use Illuminate\Database\Eloquent\Factories\Factory;

class NotificationSettingFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var string|null
     */
    protected $model = NotificationSetting::class;

    /**
     * Define the model's default state.
     *
     * @return array
     */
    public function definition(): array
    {
        $module = $this->faker->randomElement(ModuleName::getValues());
        $sub_module = $module === ModuleName::PROPOSAL ? $this->faker->randomElement(SubModuleName::getValues()) : null;
        $is_trigger = rand(0, 1);

        return [
            'module' => $module,
            'sub_module' => $sub_module,
            'is_trigger' => $is_trigger,
            'trigger_status' => $is_trigger ? $this->faker->randomElement(TriggerStatus::getValues()) : null,
            'subject' => 'Subject Notification #' . $this->faker->numberBetween(111, 999),
            'body' => $this->faker->paragraph(rand(1, 5)),
            'reminder_id' => Reminder::inRandomOrder()->first()->id,
            'is_whatsapp' => rand(0, 1),
            'is_email' => rand(0, 1),
            'is_active' => rand(0, 1),
            'created_at' => now(),
            'created_by' => 1,
            'updated_at' => now(),
            'updated_by' => 1,
        ];
    }
}
