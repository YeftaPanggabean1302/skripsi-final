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
            'proposal_number' => ['required', 'string', 'max:60'],
            'sector_id' => ['required', 'integer'],
            'stakeholder_id' => ['required', 'integer'],
            'beneficiary_id' => ['required', 'integer'],
            'title' => ['required', 'string', 'max:255'],
            'type' => ['required', 'string', 'max:20'],
            'description' => ['required', 'string'], // long text
            'number_of_beneficiary' => ['required', 'numeric'],
            'location_id' => ['required', 'integer'],
            'region' => ['required', 'string', 'max:255'],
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
            'stakeholder_id' => 'Pengusul',
            'beneficiary_id' => 'Penerima bantuan',
            'title' => 'Judul proposal',
            'type' => 'Tipe proposal',
            'description' => 'Rincian kegiatan',
            'number_of_beneficiary' => 'Jumlah penerima bantuan',
            'location_id' => 'Wilayah',
            'region' => 'Wilayah Bagian',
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
