<?php

namespace Database\Factories;

use App\Domain\MasterData\Models\SupportDocument;
use Illuminate\Database\Eloquent\Factories\Factory;

class SupportDocumentFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var string|null
     */
    protected $model = SupportDocument::class;

    /**
     * Define the model's default state.
     *
     * @return array
     */
    public function definition()
    {
        return [
            'name' => 'Dokumen No. ' . $this->faker->randomNumber(),
            'module' => $this->faker->randomElement(['PKS', 'SPM']),
            'document_types' => $this->faker->randomElement(['PDF', 'DOCX', 'XLS']),
            'is_active' => true,
            'created_by' => 1,
            'created_at' => now(),
            'updated_by' => 1,
            'updated_at' => now(),
        ];
    }
}
