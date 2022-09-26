<?php

namespace App\Http\Requests\MasterData\Headcount;

use Illuminate\Foundation\Http\FormRequest;

class HeadcountApprovalRequest extends FormRequest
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
            'role_id' => ['numeric'],
            'is_approve' => ['required', 'boolean'],
            'notes' => ['required_if:is_approve,0'],
        ];
    }
}
