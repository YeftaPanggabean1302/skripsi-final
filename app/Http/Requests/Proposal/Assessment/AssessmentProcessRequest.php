<?php

namespace App\Http\Requests\Proposal\Assessment;

use App\Domain\Approval\Enums\ApprovalState;
use App\Domain\Proposal\Enums\HandoverType;
use App\Domain\Proposal\Enums\ProposalStatus;
use Illuminate\Foundation\Http\FormRequest;

class AssessmentProcessRequest extends FormRequest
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
            'stage_percentage' => ['required_if:handover_type,=,' . HandoverType::TERMIN],
            'upload_file' => ['required'],
            'approved_budget' => ['required'],
            'approve' => ['required', 'string'],
            'with_rejected_document' => ['boolean'],
            'rejected_number' => ['required_if:with_rejected_document,1'],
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
            'stage_percentage' => 'Prosentase Tahapan',
            'upload_file' => 'Final File Assessment',
            'approved_budget' => 'Anggaran yang di setujui',
            'approve' => 'Kesimpulan Proses',
            'with_rejected_document' => 'Surat Penolakan',
            'rejected_number' => 'Nomor Surat Penolakan',
        ];
    }

    /**
     * Handle a passed validation attempt.
     *
     * @return void
     */
    protected function passedValidation(): void
    {
        if ($this->approve === ApprovalState::APPROVED) {
            $status = ProposalStatus::DONE;
        } else {
            $status = ProposalStatus::REJECTED;
        }

        $this->merge([
            'proposal_id' => (int)$this->proposal_id,
            'status' => $status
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
                'proposal_id' => $this->input('proposal_id'),
                'status' => $this->input('status'),
                'with_rejected_document' => $this->boolean('with_rejected_document'),
            ]
        );
    }
}
