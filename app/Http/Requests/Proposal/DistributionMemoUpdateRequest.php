<?php

namespace App\Http\Requests\Proposal;

use Illuminate\Foundation\Http\FormRequest;

class DistributionMemoUpdateRequest extends FormRequest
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
            'memo_number' => ['required'],
            'batch' => ['required'],
            'year' => ['required', 'numeric'],
            'description' => ['required'],
            'status' => ['required'],
            'attachment' => ['required']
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
            'memo_number' => 'Nomor distribusi memo',
            'batch' => 'Kelompok',
            'year' => 'Tahun',
            'description' => 'Perihal',
            'attachment_id' => 'Lampiran'
        ];
    }
}
