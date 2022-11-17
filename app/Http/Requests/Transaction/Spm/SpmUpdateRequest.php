<?php

namespace App\Http\Requests\Transaction\Spm;

use Illuminate\Foundation\Http\FormRequest;

class SpmUpdateRequest extends FormRequest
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
            'spm_number' => ['required', 'string'],
            'beneficiary_name' => ['required', 'string'],
            'payment_amount' => ['required', 'numeric'],
            'payment_type' => ['required', 'string'],
            'status' => ['required', 'string'],
            'attachment' => ['required', 'string'],
            'proposal_id' => ['required', 'numeric'],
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
            'spm_number' => 'Nomor SPM',
            'beneficiary_name' => 'Penerima Bantuan',
            'payment_amount' => 'Jumlah Bantuan',
            'payment_type' => 'Metode Pembayaran',
            'status' => 'Status',
            'attachment' => 'Lampiran SPM',
            'proposal_id' => 'Proposal',
            'beneficiary_document_ids.*' => 'Dokumen Pendukung',
        ];
    }
}
