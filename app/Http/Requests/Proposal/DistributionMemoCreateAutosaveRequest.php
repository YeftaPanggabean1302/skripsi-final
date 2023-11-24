<?php

namespace App\Http\Requests\Proposal;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class DistributionMemoCreateAutosaveRequest extends FormRequest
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
            'id' => ['nullable'],
            'memo_number' => ['nullable'],
            'batch' => [
                'nullable',
                'max:20',
                Rule::unique('App\Domain\Proposal\Models\DistributionMemo', 'batch')
                    ->whereNot('status', 'Draft')
                    ->whereNull('deleted_at'),
            ],
            'year' => ['nullable', 'numeric'],
            'description' => ['nullable'],
            'status' => ['nullable'],
            'upload_file' => ['nullable'],
            'proposalArray.*' => ['nullable'],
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
            'upload_file' => 'Final Lampiran',
            'proposalArray' => 'Data Proposal',
        ];
    }
}
