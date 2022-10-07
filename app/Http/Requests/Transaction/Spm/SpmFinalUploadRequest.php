<?php

namespace App\Http\Requests\Transaction\Spm;

use Illuminate\Foundation\Http\FormRequest;

class SpmFinalUploadRequest extends FormRequest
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
        ];
    }
}
