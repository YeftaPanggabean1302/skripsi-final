<?php

namespace App\Http\Requests\Proposal\Assessment;

use App\Domain\Proposal\Enums\HandoverType;
use App\Domain\Proposal\Enums\ProposalStatus;
use Illuminate\Foundation\Http\FormRequest;

class AssessmentUpdateRequest extends FormRequest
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
            'handover_type' => ['required'],
            'handover_method' => ['required'],
            'stage_percentage' => ['required_if:handover_type,=,' . HandoverType::TERMIN],
            'upload_file' => ['nullable'],
            'approved_budget' => ['required'],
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
            'handover_type' => 'Tipe Penyerahan',
            'handover_method' => 'Metode Serah Terima',
            'stage_percentage' => 'Prosentase Tahapan',
            'upload_file' => 'File Assessment',
            'approved_budget' => 'Anggaran yang di setujui',
        ];
    }

    /**
     * Handle a passed validation attempt.
     *
     * @return void
     */
    protected function passedValidation(): void
    {
        $this->merge([
            'id' => (int)$this->id,
            'proposal_id' => (int)$this->proposal_id,
            'status' => $this->is_draft ? ProposalStatus::DRAFT : ProposalStatus::APPROVAL
        ]);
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
                'id' => $this->input('id'),
                'proposal_id' => $this->input('proposal_id'),
                'status' => $this->input('status'),
            ]
        );
    }
}
