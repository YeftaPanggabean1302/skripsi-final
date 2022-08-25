<?php

namespace App\Http\Requests\Proposal\Survey;

use App\Domain\Proposal\Enums\ProposalStatus;
use Illuminate\Foundation\Http\FormRequest;

class SurveyUpdateRequest extends FormRequest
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
            'file_survey' => ['nullable'],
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
            'file_survey' => 'File Survey',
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
                'id' => $this->id,
                'proposal_id' => $this->proposal_id,
                'status' => $this->request->is_draft ? ProposalStatus::DRAFT : ProposalStatus::PROCESS,
            ]
        );
    }
}
