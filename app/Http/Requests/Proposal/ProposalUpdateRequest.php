<?php

namespace App\Http\Requests\Proposal;

use App\Domain\Proposal\Enums\ProposalType;
use Illuminate\Foundation\Http\FormRequest;

class ProposalUpdateRequest extends FormRequest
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
            'beneficary_id' => 'Penerima bantuan',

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
     * Get the validated data from the request.
     *
     * @return array
     */
    public function validated(): array
    {
        $phase = ProposalType::status($this->input('type'));

        return array_merge(
            parent::validated(),
            [
                'phase' => $phase,
                'is_draft' => $this->input('is_draft'),
                'need_a_survey' => $this->input('type') === ProposalType::TJSL
                    ? $this->input('need_a_survey') ?? false
                    : false,
            ]
        );
    }
}
