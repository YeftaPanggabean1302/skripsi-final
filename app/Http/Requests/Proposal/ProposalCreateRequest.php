<?php

namespace App\Http\Requests\Proposal;

use Illuminate\Foundation\Http\FormRequest;

class ProposalCreateRequest extends FormRequest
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
            'proposal_number' => ['required'],
            'sector_id' => ['required'],

            // TODO: jika sudah ada tabel nya maka di pasang required
            'stakeholder_id' => ['nullable'],
            'beneficary_id' => ['nullable'],

            'title' => ['required'],
            'type' => ['required'],
            'description' => ['required'],
            'number_of_beneficary' => ['required', 'numeric'],
            'location_id' => ['required'],
            'proposed_budget' => ['required', 'numeric'],
            'approved_budget' => ['required', 'numeric'],
            'need_a_survey' => ['required'],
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
            'proposal_number' => 'Nomor proposal',
            'sector_id' => 'Sektor',

            // TODO: jika sudah ada tabel nya maka di pasang required
            'stakeholder_id' => 'Stakeholder',
            'beneficary_id' => 'Penerima',

            'title' => 'Judul proposal',
            'type' => 'Tipe proposal',
            'description' => 'Rincian kegiatan',
            'number_of_beneficary' => 'Jumlah penerima bantuan',
            'location_id' => 'Wilayah',
            'proposed_budget' => 'Anggaran usulan',
            'approved_budget' => 'Anggaran disetujui',
            'need_a_survey' => 'Memerlukan survey',
        ];
    }

    /**
     * Handle a passed validation attempt.
     *
     * @return void
     */
    protected function passedValidation()
    {
        //
    }
}
