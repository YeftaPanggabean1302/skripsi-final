<?php

namespace App\Http\Requests\Proposal\Assessment;

use App\Domain\Approval\Enums\ApprovalState;
use Illuminate\Foundation\Http\FormRequest;

class AssessmentApprovalRequest extends FormRequest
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
            'approve' => ['required', 'string'],
            'notes' => ['required_if:approve,' . ApprovalState::FEEDBACK],
            'is_generate' => ['boolean'],
            'rejected_number' => ['required_if:is_generate,1'],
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
            'approve' => 'Kesimpulan Assessment',
            'notes' => 'Catatan Masukan',
            'is_generate' => 'Generate Dokumen Surat Penolakan',
            'rejected_number' => 'Nomor Surat Penolakan',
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
                'is_generate' => $this->boolean('is_generate'),
            ]
        );
    }
}
