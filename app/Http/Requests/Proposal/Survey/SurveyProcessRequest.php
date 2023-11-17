<?php

namespace App\Http\Requests\Proposal\Survey;

use App\Domain\Approval\Enums\ApprovalState;
use App\Domain\Proposal\Enums\ProposalStatus;
use Illuminate\Foundation\Http\FormRequest;

class SurveyProcessRequest extends FormRequest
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
            'condition' => ['required'],
            'upload_file' => ['required'],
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
            'condition' => 'Tahapan',
            'upload_file' => 'Final File Survey',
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
        if ($this->is_draft) {
            $status = ProposalStatus::DRAFT;
        } else if ($this->approve === ApprovalState::APPROVED) {
            $status = ProposalStatus::DONE;
        } else {
            $status = ProposalStatus::REJECTED;
        }

        $this->merge([
            'proposal_id' => (int)$this->proposal_id,
            'status' => $status,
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
