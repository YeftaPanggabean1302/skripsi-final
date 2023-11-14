<?php

namespace App\Http\Requests\Proposal\Survey;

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
            'proposal_id' => (int)$this->proposal_id,
            'status' => $this->is_draft ? ProposalStatus::DRAFT : ProposalStatus::DONE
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
            ]
        );
    }
}
