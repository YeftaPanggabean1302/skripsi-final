<?php

namespace App\Http\Requests\Common;

use Illuminate\Foundation\Http\FormRequest;

class AttachmentRequest extends FormRequest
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
            'module' => ['required'],
            'upload_file' => ['required', 'mimes:png,jpg,doc,docx,pdf,xls,xlsx,zip'],
            'prefix' => ['nullable'],
            'version' => ['nullable', 'integer'],
        ];
    }
}
