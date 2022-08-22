<?php

namespace App\Http\Requests\Component;

use Illuminate\Foundation\Http\FormRequest;

class SelectOptionRequest extends FormRequest
{
    public mixed $keyword;
    public mixed $columns;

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
            'keyword' => ['nullable', 'alpha_num'],
            'columns' => ['nullable', 'alpha_num'],
        ];
    }
}
