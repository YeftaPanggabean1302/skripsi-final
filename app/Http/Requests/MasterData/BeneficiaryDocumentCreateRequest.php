<?php

namespace App\Http\Requests\MasterData;

use App\Domain\MasterData\Enums\SupportDocumentModuleEnum;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class BeneficiaryDocumentCreateRequest extends FormRequest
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
            'attachment' => ['required', 'string'],
            'draft_pks_id' => ['nullable', 'string'],
            'pks_id' => ['nullable', 'string'],
            'spm_id' => ['nullable', 'string'],
        ];
    }
}
