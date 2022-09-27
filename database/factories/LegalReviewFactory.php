<?php

namespace Database\Factories;

use App\Domain\Transaction\Enums\LegalReviewStatus;
use App\Domain\Transaction\Models\LegalReview;
use App\Domain\Transaction\Models\LegalReviewSubmission;
use Illuminate\Database\Eloquent\Factories\Factory;

class LegalReviewFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var string|null
     */
    protected $model = LegalReview::class;

    /**
     * Define the model's default state.
     *
     * @return array
     */
    public function definition(): array
    {
        $legalReviewSubmission = LegalReviewSubmission::has('legalReviewSubmissionPksUser')->inRandomOrder()->first();

        return [
            'legal_review_number' => $this->faker->randomNumber() . '/Legal-Review/TJSL/2022',
            'legal_review_submission_id' => $legalReviewSubmission->id,
            'pks_id' => $legalReviewSubmission->legalReviewSubmissionPksUser()->inRandomOrder()->first()->pivot->pks_id,
            'status' => LegalReviewStatus::LEGAL_REVIEW_APPROVED_FROM_RECEIVER,
            'description' => $this->faker->text(),
            'created_at' => now(),
            'created_by' => 1,
            'updated_at' => now(),
            'updated_by' => 1,
        ];
    }
}
