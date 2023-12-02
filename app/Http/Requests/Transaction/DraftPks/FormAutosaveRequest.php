<?php

namespace App\Http\Requests\Transaction\DraftPks;

use App\Domain\Transaction\Enums\DraftPksStatusEnum;
use Illuminate\Foundation\Http\FormRequest;

class FormAutosaveRequest extends FormRequest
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
            'id' => ['nullable'],
            'pks_number' => ['nullable'],
            'proposal_id' => ['nullable'],
            'description' => ['nullable'],
            'upload_file' => ['nullable'],
            'support_document_ids' => ['nullable', 'array'],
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
            'pks_number' => 'Nomor Draft PKS',
            'proposal_id' => 'Nomor - Judul Proposal',
            'description' => 'Tentang',
            'upload_file' => 'Lampiran Draft PKS',
            'support_document_ids' => 'Daftar Dokumen Pendukung',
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
            'status' => $this->is_draft ? DraftPksStatusEnum::DRAFT : DraftPksStatusEnum::LEGAL_REVIEW_REQUEST,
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
