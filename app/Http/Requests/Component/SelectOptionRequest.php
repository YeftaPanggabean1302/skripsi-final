<?php

namespace App\Http\Requests\Component;

use Illuminate\Foundation\Http\FormRequest;

class SelectOptionRequest extends FormRequest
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
            'keyword' => ['nullable', 'regex:/^[a-zA-Z0-9_\s.,\/]+$/i'],
            'columns' => ['nullable', 'regex:/^[a-z0-9\,\_]+$/i'],
            'condition_column' => ['nullable'],
            'condition_value' => ['nullable', 'required_with:condition_column'],
        ];
    }
}
