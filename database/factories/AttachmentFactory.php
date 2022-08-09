<?php

namespace Database\Factories;

use App\Domain\MasterData\Models\Attachment;
use Illuminate\Database\Eloquent\Factories\Factory;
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
        return [
            'files' => $this->randomFileNames(rand(1, 19)),
        ];
    }

    private function randomFileNames($digit): string
    {
        $arrays = [];
        for ($i = 0; $i < $digit; $i++) {
            $arrays[$i] = Str::random() . '.pdf';
        }

        return collect($arrays)->implode(',');
    }
}
