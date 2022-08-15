<?php

namespace Database\Factories;

use App\Domain\Common\Models\Attachment;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Carbon;
use Illuminate\Support\Str;

class AttachmentFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var string|null
     */
    protected $model = Attachment::class;

    /**
     * Define the model's default state.
     *
     * @return array
     */
    public function definition()
    {
        $created_at = $this->faker->dateTime()->format('Y-m-d H:i:s');

        return [
            'upload_file' => Str::random() . '.' . $this->faker->randomElement(['pdf', 'docx', 'jpg', 'png']),
            'created_by' => 1,
            'updated_by' => 1,
            'created_at' => $created_at,
            'updated_at' => Carbon::parse($created_at)->addDays($this->faker->randomDigit()),
        ];
    }
}
