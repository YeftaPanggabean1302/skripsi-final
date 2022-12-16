<?php

namespace App\Http\Requests\Proposal\Bast;

use Illuminate\Foundation\Http\FormRequest;

class BastFinalUploadRequest extends FormRequest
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
            'attachment' => ['required', 'string'],
            'accountBook' => ['required', 'string'],
            'rab' => ['required', 'string'],
            'receipt' => ['required', 'string'],
            'invoice' => ['nullable'],
        ];
    }
}
