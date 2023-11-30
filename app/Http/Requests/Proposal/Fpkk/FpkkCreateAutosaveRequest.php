<?php

namespace App\Http\Requests\Proposal\Fpkk;

use Illuminate\Foundation\Http\FormRequest;

class FpkkCreateAutosaveRequest extends FormRequest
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
            'id' => ['nullable', 'numeric'],
            'fpkk_number' => ['nullable', 'string'],
            'allocated_budget' => ['nullable', 'numeric', 'min:0'],
            'implementation_start_date' => ['nullable', 'date'],
            'implementation_end_date' => ['nullable', 'date'],
            'activity_name' => ['nullable', 'string'],
            'activity_description' => ['nullable', 'string'],
            'status' => ['nullable', 'string'],
            'proposal_id' => ['nullable', 'numeric'],
            'attachment' => ['nullable', 'string'],
        ];
    }

    /**
     * Get the custom attributes for validator errors.
     *
     * @return array
     */
    public function attributes(): array
    {
        return [
            'fpkk_number' => 'Nomor FPKK',
            'allocated_budget' => 'Alokasi Anggaran',
            'implementation_start_date' => 'Mulai Pelaksanaan',
            'implementation_end_date' => 'Selesai Pelaksanaan',
            'activity_name' => 'Nama Kegiatan',
            'activity_description' => 'Uraian Kegiatan',
            'status' => 'Status',
            'proposal_id' => 'Proposal',
            'attachment' => 'Lampiran FPKK',
        ];
    }
}
