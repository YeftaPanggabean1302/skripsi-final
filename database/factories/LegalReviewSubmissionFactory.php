<?php

namespace Database\Factories;

use App\Domain\Transaction\Enums\LegalReviewSubmissionStatus;
use App\Domain\Transaction\Models\LegalReviewSubmission;
use Illuminate\Database\Eloquent\Factories\Factory;

class LegalReviewSubmissionFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var string|null
     */
    protected $model = LegalReviewSubmission::class;

    /**
     * Define the model's default state.
     *
     * @return array
     */
    public function definition(): array
    {
        return [
            'submission_number' => $this->faker->randomNumber() . '/Pengajuan-LR/TJSL/2022',
            'description' => $this->faker->text(),
            'status' => LegalReviewSubmissionStatus::CREATED_LEGAL_REVIEW,
            'created_at' => now(),
            'created_by' => 1,
            'updated_at' => now(),
            'updated_by' => 1,
        ];
    }
}
