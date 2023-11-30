<?php

namespace App\Http\Requests\Proposal\Bast;

use Illuminate\Foundation\Http\FormRequest;

class BastCreateAutosaveRequest extends FormRequest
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
            'bast_number' => ['nullable', 'string'],
            'company_name' => ['nullable', 'string'],
            'secondary_party' => ['nullable', 'string'],
            'proposal_id' => ['nullable', 'integer'],
            'attachment' => ['nullable', 'string'],

            'rab' => ['nullable', 'string'],
            'accountBook' => ['nullable', 'string'],
            'receipt' => ['nullable', 'string'],
            'invoice' => ['nullable', 'string'],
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
            'bast_number' => 'Nomor BAST',
            'company_name' => 'Nama Perusahaan',
            'secondary_party' => 'Pihak Kedua',
            'proposal_id' => 'Proposal Terkait',
            'attachment' => 'Final Lampiran Bast',

            'rab' => 'RAB',
            'accountBook' => 'Buku tabungan',
            'receipt' => 'Kuitansi',
            'invoice' => 'Invoice',
        ];
    }
}
