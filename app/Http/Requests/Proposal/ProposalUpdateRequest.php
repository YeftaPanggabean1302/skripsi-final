<?php

namespace App\Http\Requests\Proposal;

use App\Domain\Proposal\Enums\ProposalPhaseType;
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
            'sector_id' => ['required', 'integer'],
            'stakeholder_id' => ['required', 'integer'],
            'beneficiary_id' => ['required', 'integer'],
            'title' => ['required'],
            'type' => ['required'],
            'description' => ['required'],
            'number_of_beneficiary' => ['required', 'numeric', 'min:0'],
            'location_id' => ['required', 'integer'],
            'region' => ['required', 'string'],
            'proposed_budget' => ['required', 'numeric', 'min:0'],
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
                'phase' => $this->getPhase(),
                'is_draft' => $this->get('is_draft') ?? false,
                'need_a_survey' => $this->input('type') === ProposalType::TJSL
                    ? $this->input('need_a_survey') ?? false
                    : false,
            ]
        );
    }

    /**
     * Fungsi untuk menentukan phase dari request
     *
     * @return string
     */
    private function getPhase(): string
    {
        $phase = ProposalPhaseType::DONE;
        if ($this->has('is_done') && !$this->get('is_done')) {
            $phase = ProposalType::status($this->input('type'));
        } else if ($this->get('is_draft') && $this->has('type')) {
            $phase = ProposalType::status($this->input('type'));
        }

        return $phase;
    }
}
