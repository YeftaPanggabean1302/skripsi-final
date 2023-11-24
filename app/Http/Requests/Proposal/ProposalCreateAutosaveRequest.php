<?php

namespace App\Http\Requests\Proposal;

use App\Domain\Proposal\Enums\ProposalType;
use Illuminate\Foundation\Http\FormRequest;

class ProposalCreateAutosaveRequest extends FormRequest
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
            'sector_id' => ['nullable', 'integer'],
            'stakeholder_id' => ['nullable', 'integer'],
            'beneficiary_id' => ['nullable', 'integer'],
            'title' => ['nullable', 'string', 'max:255'],
            'type' => ['nullable', 'string', 'max:20'],
            'description' => ['nullable', 'string'], // long text
            'number_of_beneficiary' => ['nullable', 'numeric'],
            'location_id' => ['nullable', 'integer'],
            'region' => ['nullable', 'string', 'max:255'],
            'proposed_budget' => ['nullable', 'numeric'],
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
        return array_merge(
            parent::validated(),
            [
                'phase' => $this->input('type') ? ProposalType::status($this->input('type')) : null,
                'is_draft' => $this->get('is_draft') ?? false,
                'need_a_survey' => $this->input('type') === ProposalType::TJSL
                    ? $this->input('need_a_survey') ?? false
                    : false,
                'approved_budget' => 0,
            ]
        );
    }
}
