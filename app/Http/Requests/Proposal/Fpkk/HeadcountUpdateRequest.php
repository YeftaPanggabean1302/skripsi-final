<?php

namespace App\Http\Requests\Proposal\Fpkk;

use Illuminate\Foundation\Http\FormRequest;

class HeadcountUpdateRequest extends FormRequest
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
            'headcount_load' => ['required', 'string'],
            'available_budget' => ['required', 'numeric'],
        ];
    }
}
