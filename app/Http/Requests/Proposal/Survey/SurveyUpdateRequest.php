<?php

namespace App\Http\Requests\Proposal\Survey;

use Illuminate\Validation\Rule;
use App\Domain\Proposal\Models\Proposal;
use Illuminate\Foundation\Http\FormRequest;
use App\Domain\Proposal\Enums\ProposalStatus;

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
        $proposal = Proposal::findOrFail($this->proposal_id);
        return [
            'condition' => [Rule::when($proposal->is_draft, 'required', 'nullable')],
            'upload_file' => ['required', 'string'],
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
            'upload_file' => 'File Survey',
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
                'id' => $this->input('id'),
                'proposal_id' => $this->input('proposal_id'),
                'status' => $this->input('status'),
            ]
        );
    }
}
