<?php

namespace App\Http\Requests\Proposal\FSA;

use Illuminate\Foundation\Http\FormRequest;

class FsaApprovalRequest extends FormRequest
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
            'upload_file' => ['required_if:is_approve,0', 'mimes:pdf,doc,docx'],
        ];
    }
}
