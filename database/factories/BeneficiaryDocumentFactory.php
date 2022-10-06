<?php

namespace Database\Factories;

use App\Domain\MasterData\Models\Beneficiary;
use App\Domain\MasterData\Models\BeneficiaryDocument;
use App\Domain\MasterData\Models\SupportDocument;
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
            'beneficiary_id' => Beneficiary::inRandomOrder()->first()->id,
            'support_document_id' => SupportDocument::inRandomOrder()->first()->id,
            'created_by' => 1,
            'updated_by' => 1,
        ];
    }
}
