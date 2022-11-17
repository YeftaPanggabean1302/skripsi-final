<?php

namespace App\Http\Requests\Proposal\Fpkk;

use Illuminate\Foundation\Http\FormRequest;

class FpkkCreateRequest extends FormRequest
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
            'fpkk_number' => ['required', 'string'],
            'allocated_budget' => ['required', 'numeric'],
            'implementation_start_date' => ['required', 'date'],
            'implementation_end_date' => ['required', 'date'],
            'activity_name' => ['required', 'string'],
            'activity_description' => ['required', 'string'],
            'status' => ['required', 'string'],
            'proposal_id' => ['required', 'numeric'],
            'attachment' => ['required', 'string'],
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
