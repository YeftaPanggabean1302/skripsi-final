<?php

namespace App\Http\Requests\Transaction\PKS;

use App\Domain\Transaction\Enums\PksStatusEnum;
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
            'pks_number' => ['required'],
            'proposal_id' => ['required'],
            'description' => ['required'],
            'upload_file' => ['nullable'],
            'support_document_ids' => ['required', 'array'],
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
            'pks_number' => 'Nomor PKS',
            'proposal_id' => 'Nomor/Judul Proposal',
            'description' => 'Tentang',
            'upload_file' => 'Lampiran PKS',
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
            'status' => $this->is_draft ? PksStatusEnum::DRAFT : PksStatusEnum::LEGAL_REVIEW_REQUEST,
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
