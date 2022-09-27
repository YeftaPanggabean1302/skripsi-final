<?php

namespace App\Http\Requests\Transaction\LegalReviewSubmission;

use App\Domain\Transaction\Enums\LegalReviewSubmissionStatus;
use Illuminate\Foundation\Http\FormRequest;

class FormUpdateRequest extends FormRequest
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
            'submission_number' => ['required'],
            'description' => ['required'],
            'upload_file' => ['nullable'],
            'pks_ids' => ['required', 'array'],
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
            'submission_number' => 'Nomor Pengajuan Legal Review',
            'description' => 'Tentang',
            'upload_file' => 'Lampiran',
            'pks_ids' => 'Daftar Draft PKS',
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
            'status' => $this->is_draft ? LegalReviewSubmissionStatus::DRAFT : LegalReviewSubmissionStatus::APPROVAL_LEGAL_REVIEW_REQUEST,
            'count' => count($this->pks_ids),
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
                'count' => $this->input('count'),
            ]
        );
    }
}
