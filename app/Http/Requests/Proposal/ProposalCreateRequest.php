<?php

namespace App\Http\Requests\Proposal;

use App\Domain\Proposal\Enums\ProposalType;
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
            'sector_id' => ['required', 'integer'],

            // TODO: jika sudah ada tabel nya maka di pasang required
            'stakeholder_id' => ['nullable', 'integer'],
            'beneficiary_id' => ['required', 'integer'],

            'title' => ['required'],
            'type' => ['required'],
            'description' => ['required'],
            'number_of_beneficiary' => ['required', 'numeric'],
            'location_id' => ['required', 'integer'],
            'proposed_budget' => ['required', 'numeric'],
            'need_a_survey' => ['nullable', 'boolean'],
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
            'beneficiary_id' => 'Penerima bantuan',

            'title' => 'Judul proposal',
            'type' => 'Tipe proposal',
            'description' => 'Rincian kegiatan',
            'number_of_beneficiary' => 'Jumlah penerima bantuan',
            'location_id' => 'Wilayah',
            'proposed_budget' => 'Anggaran usulan',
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
                'is_draft' => $this->get('is_draft') ?? false,
                'need_a_survey' => $this->input('type') === ProposalType::TJSL
                    ? $this->input('need_a_survey') ?? false
                    : false,
                'approved_budget' => 0,
            ]
        );
    }
}
