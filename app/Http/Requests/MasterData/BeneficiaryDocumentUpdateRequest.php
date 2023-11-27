<?php

namespace App\Http\Requests\MasterData;

use Illuminate\Foundation\Http\FormRequest;

class BeneficiaryDocumentUpdateRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     *
     * @return bool
     */
    public function authorize()
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array
     */
    public function rules()
    {
        return [
            'support_document' => ['required'],
            'attachment' => ['nullable', 'string'],
            'draft_pks_id' => ['nullable', 'string'],
            'pks_id' => ['nullable', 'string'],
            'spm_id' => ['nullable', 'string'],
        ];
    }
}
