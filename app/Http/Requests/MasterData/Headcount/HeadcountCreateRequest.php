<?php

namespace App\Http\Requests\MasterData\Headcount;

use Illuminate\Foundation\Http\FormRequest;

class HeadcountCreateRequest extends FormRequest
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
            'year' => ['numeric'],
            'headcount_load' => ['required', 'string'],
            'available_budget' => ['required', 'numeric'],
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
            'year' => 'Tahun',
            'headcount_load' => 'Nama Headcount',
            'available_budget' => 'Jumlah Anggaran',
        ];
    }
}
