<?php

namespace App\Http\Requests\Transaction\Spm;

use Illuminate\Foundation\Http\FormRequest;

class SpmApprovalRequest extends FormRequest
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
            'role_ids.*' => ['numeric', 'nullable'],
            'user_ids.*' => ['numeric', 'nullable'],
            'role_id' => ['numeric', 'required'],
            'user_id' => ['numeric', 'nullable'],
            'is_approve' => ['required', 'boolean'],
            'attachment' => ['required_if:is_approve,1', 'string'],
            'notes' => ['required_if:is_approve,0'],
        ];
    }
}
