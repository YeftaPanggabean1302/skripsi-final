<?php

namespace App\Http\Requests\Proposal\Bast;

use Illuminate\Foundation\Http\FormRequest;

class BastCreateRequest extends FormRequest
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
            'bast_number' => ['required', 'string'],
            'company_name' => ['required', 'string'],
            'secondary_party' => ['required', 'string'],
            'proposal_id' => ['required', 'integer'],
            'attachment' => ['required', 'string'],

            'rab' => ['required', 'string'],
            'accountBook' => ['required', 'string'],
            'receipt' => ['required', 'string'],
            'invoice' => ['nullable'],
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
