<?php

namespace App\Http\Requests\Transaction\LegalReview;

use App\Domain\Transaction\Enums\LegalReviewStatus;
use Illuminate\Foundation\Http\FormRequest;

class FormCreateAutosaveRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     *
     * @return bool
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array
     */
    public function rules(): array
    {
        return [
            'id' => ['nullable', 'numeric'],
            'legal_review_number' => ['nullable', 'unique:legal_reviews,legal_review_number,' . $this->id],
            'legal_review_submission_id' => ['nullable'],
            'pks_id' => ['nullable'],
            'description' => ['nullable'],
            'upload_file' => ['nullable'],
        ];
    }

    /**
     * Get custom attributes for validator errors.
     *
     * @return array
     */
    public function attributes(): array
    {
        return [
            'legal_review_number' => 'Nomor Legal Review',
            'legal_review_submission_id' => 'Pengajuan Legal Review',
            'pks_id' => 'Draft PKS',
            'description' => 'Perihal',
            'upload_file' => 'Lampiran Legal Review',
        ];
    }

    /**
     * Handle a passed validation attempt.
     *
     * @return void
     */
    protected function passedValidation(): void
    {
        $this->merge([
            'status' => $this->is_draft ? LegalReviewStatus::DRAFT : LegalReviewStatus::APPROVAL_LEGAL_REVIEW,
        ]);
    }

    /**
     * Get the validated data from the request.
     *
     * @return array
     */
    public function validated(): array
    {
        return array_merge(
            parent::validated(),
            [
                'status' => $this->input('status'),
            ]
        );
    }
}
