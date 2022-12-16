<?php

namespace Database\Factories;

use App\Domain\MasterData\Models\Beneficiary;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Carbon;

class BeneficiaryFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var string|null
     */
    protected $model = Beneficiary::class;

    /**
     * Define the model's default state.
     *
     * @return array
     */
    public function definition(): array
    {
        $created_at = $this->faker->dateTime()->format('Y-m-d H:i:s');

        return [
            'beneficiary_number' => $this->faker->randomNumber(3) . '/SMI/TJSL/' . $this->faker->year(),
            'company_name' => $this->faker->company,
            'address' => $this->faker->address,
            'pic_name1' => $this->faker->name,
            'pic_name2' => $this->faker->name,
            'position1' => $this->faker->jobTitle,
            'position2' => $this->faker->jobTitle,
            'bank_ref_name' => $this->faker->name,
            'bank_name' => $this->faker->creditCardType,
            'bank_account_number' => $this->faker->creditCardNumber,
            'bank_branch_office' => $this->faker->city,
            'created_by' => 1,
            'updated_by' => 1,
            'created_at' => $created_at,
            'updated_at' => Carbon::parse($created_at)->addDays($this->faker->randomDigit),
        ];
    }
}
