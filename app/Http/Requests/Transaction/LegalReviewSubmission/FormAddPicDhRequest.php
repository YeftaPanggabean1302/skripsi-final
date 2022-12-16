<?php

namespace App\Http\Requests\Transaction\LegalReviewSubmission;

use Illuminate\Foundation\Http\FormRequest;

class FormAddPicDhRequest extends FormRequest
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
            'pic_dh_ids' => ['required', 'array'],
        ];
    }

    /**
     * Get custom attributes for validator errors.
     *
     * @return array
     */
    public function attributes(): array
    {
        return [
            'pic_dh_ids' => 'PIC DH',
        ];
    }
}
