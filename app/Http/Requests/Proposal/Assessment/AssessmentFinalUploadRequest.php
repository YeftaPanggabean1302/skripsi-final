<?php

namespace App\Http\Requests\Proposal\Assessment;

use Illuminate\Foundation\Http\FormRequest;

class AssessmentFinalUploadRequest extends FormRequest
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
            'upload_file' => ['nullable'],
        ];
    }
}
