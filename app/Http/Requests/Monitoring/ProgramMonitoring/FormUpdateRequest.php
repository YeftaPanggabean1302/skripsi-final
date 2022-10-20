<?php

namespace App\Http\Requests\Monitoring\ProgramMonitoring;

use Illuminate\Foundation\Http\FormRequest;

class FormUpdateRequest extends FormRequest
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
            'proposal_id' => ['required'],
            'progress' => ['required'],
            'upload_file' => ['nullable'],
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
            'proposal_id' => 'Pilih Proposal',
            'progress' => 'Prosentase Progress Program TJSL',
            'upload_file' => 'Lampiran Laporan Pemantauan',
        ];
    }
}
