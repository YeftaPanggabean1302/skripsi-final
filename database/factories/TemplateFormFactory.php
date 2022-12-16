<?php

namespace Database\Factories;

use App\Domain\MasterData\Models\TemplateForm;
use Illuminate\Database\Eloquent\Factories\Factory;

class TemplateFormFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var string|null
     */
    protected $model = TemplateForm::class;

    /**
     * Define the model's default state.
     *
     * @return array
     */
    public function definition(): array
    {
        return [
            'is_active' => true,
            'created_by' => 1,
            'updated_by' => 1,
        ];
    }

    /**
     * Set name attribute
     *
     * @param string $name
     * @return Factory
     */
    public function setName(string $name): Factory
    {
        return $this->state(function () use ($name) {
            return [
                'name' => $name,
            ];
        });
    }
}
