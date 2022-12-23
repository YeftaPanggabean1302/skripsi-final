<?php

namespace App\Http\Requests\Transaction\LegalReviewSubmission;

use Illuminate\Foundation\Http\FormRequest;

class FormUploadFinalRequest extends FormRequest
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
            'upload_file' => ['required'],
            'additional_files' => ['array'],
            'additional_files.*.file' => ['nullable'],
            'additional_files.*.label' => ['nullable'],
        ];
    }
}
