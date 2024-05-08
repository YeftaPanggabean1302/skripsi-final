<?php

namespace App\Http\Requests\Component;

use Illuminate\Foundation\Http\FormRequest;

class SelectOptionLocationRequest extends FormRequest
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
            'keyword' => ['nullable'],
            'columns' => ['nullable', 'regex:/^[a-z0-9\,\_]+$/i'],
            'condition_column' => ['nullable'],
            'condition_value' => ['nullable'],
        ];
    }
}
