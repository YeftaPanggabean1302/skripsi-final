<?php

namespace Database\Factories;

use App\Domain\IAM\Models\User;
use App\Domain\Notification\Enums\ModuleName;
use App\Domain\Notification\Models\NotificationSetting;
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
        $send_via = rand(0, 1);

        return [
            'module' => $this->faker->randomElement(ModuleName::getValues()),
            'to_id' => User::hasPriviledgeApproved()->inRandomOrder()->first()->id,
            'cc' => $this->generateEmails(rand(4, 8)),
            'bcc' => $this->generateEmails(rand(4, 8)),
            'subject' => 'Subject Notification #' . $this->faker->numberBetween(111, 999),
            'body' => $this->faker->paragraph(1),
            'is_whatsapp' => $send_via,
            'is_email' => !$send_via,
            'is_active' => true,
            'created_at' => now(),
            'created_by' => 1,
            'updated_at' => now(),
            'updated_by' => 1,
        ];
    }

    /**
     * Generate fake emails for testing
     *
     * @param integer $total
     * @return string
     */
    private function generateEmails(int $total): string
    {
        $emails = [];
        for ($i = 0; $i < $total; $i++) {
            $emails[] = $this->faker->safeEmail;
        }

        return implode(',', $emails);
    }
}
