<?php

namespace App\Http\Requests\Transaction\Spm;

use Illuminate\Foundation\Http\FormRequest;

class SpmCreateRequest extends FormRequest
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
            'proposal_id' => ['required', 'numeric'],
            'attachment' => ['required', 'string'],
            'beneficiary_document_ids.*' => ['nullable', 'numeric'],
        ];
    }
}
