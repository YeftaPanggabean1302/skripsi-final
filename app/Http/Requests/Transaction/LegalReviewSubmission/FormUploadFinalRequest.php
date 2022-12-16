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
            'additional_file_1' => ['nullable'],
            'additional_file_2' => ['nullable'],
            'additional_file_3' => ['nullable'],
            'additional_file_4' => ['nullable'],
            'additional_file_5' => ['nullable'],
            'additional_file_6' => ['nullable'],
            'additional_file_7' => ['nullable'],
            'additional_file_8' => ['nullable'],
            'additional_file_9' => ['nullable'],
            'additional_file_10' => ['nullable'],
        ];
    }
}
