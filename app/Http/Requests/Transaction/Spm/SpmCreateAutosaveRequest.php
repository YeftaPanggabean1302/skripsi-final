<?php

namespace App\Http\Requests\Transaction\Spm;

use Illuminate\Foundation\Http\FormRequest;

class SpmCreateAutosaveRequest extends FormRequest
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
            'spm_number' => ['nullable', 'string'],
            'beneficiary_name' => ['nullable', 'string'],
            'payment_amount' => ['nullable', 'numeric'],
            'payment_type' => ['nullable', 'string'],
            'status' => ['nullable', 'string'],
            'proposal_id' => ['nullable', 'numeric'],
            'attachment' => ['nullable', 'string'],
            'beneficiary_document_ids' => ['nullable', 'array'],
            'beneficiary_document_ids.*' => ['nullable', 'numeric'],
        ];
    }

    /**
     * Get the custom attributes for validator errors.
     *
     * @return array
     */
    public function attributes(): array
    {
        return [
            'id' => 'ID',
            'spm_number' => 'Nomor SPM',
            'beneficiary_name' => 'Penerima Bantuan',
            'payment_amount' => 'Jumlah Bantuan',
            'payment_type' => 'Metode Pembayaran',
            'status' => 'Status',
            'proposal_id' => 'Proposal',
            'attachment' => 'Lampiran SPM',
            'beneficiary_document_ids' => 'Dokumen Pendukung',
            'beneficiary_document_ids.*' => 'Dokumen Pendukung',
        ];
    }
}
