<?php

namespace App\Http\Requests\Proposal\Bast;

use Illuminate\Foundation\Http\FormRequest;

class BastApprovalRequest extends FormRequest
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
            'is_approve' => ['required', 'boolean'],
            'attachment' => ['required_if:is_approve,1'],
            'notes' => ['required_if:is_approve,0'],
        ];
    }
}
