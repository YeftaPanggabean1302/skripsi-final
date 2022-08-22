<?php

namespace Database\Factories;

use App\Domain\MasterData\Models\BeneficiaryDocument;
use Illuminate\Database\Eloquent\Factories\Factory;

class BeneficiaryDocumentFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var string|null
     */
    protected $model = BeneficiaryDocument::class;

    /**
     * Define the model's default state.
     *
     * @return array
     */
    public function definition()
    {
        return [
            'beneficiary_id' => $this->faker->numberBetween(1, 5),
            'support_document_id' => $this->faker->numberBetween(1, 5),
            'created_by' => 1,
            'updated_by' => 1,
        ];
    }
}
