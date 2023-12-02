<?php

namespace App\Http\Requests\Transaction\Pks;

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
            'pks_number' => ['nullable'],
            'proposal_id' => ['required'],
            'description' => ['required'],
            'upload_file' => ['nullable'],
            'pks_status' => ['nullable'],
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
            'pks_number' => 'Nomor PKS',
            'proposal_id' => 'Nomor - Judul Proposal',
            'description' => 'Tentang',
            'upload_file' => 'Lampiran PKS',
            'support_document_ids' => 'Document Pendukung',
        ];
    }

    /**
     * Handle a passed validation attempt.
     *
     * @return void
     */
    protected function passedValidation(): void
    {
        $status = null;
        if ($this->is_draft) {
            $status = PksStatusEnum::DRAFT;
        } else {
            if ($this->pks_status == PksStatusEnum::PKS_APPROVED) {
                $status = $this->pks_status;
            } else {
                $status = PksStatusEnum::PKS_APPROVAL;
            }
        }

        $this->merge([
            'status' => $status,
        ]);
    }

    /**
     * Get the validated data from the request.
     *
     * @return array
     */
    public function validated(): array
    {
        return collect(
            array_merge(
                parent::validated(),
                [
                    'status' => $this->input('status'),
                ]
            )
        )->forget('pks_status')->toArray();
    }
}
