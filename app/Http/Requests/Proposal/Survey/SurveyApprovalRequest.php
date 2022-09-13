<?php

namespace App\Http\Requests\Proposal\Survey;

use App\Domain\Approval\Enums\ApprovalState;
use Illuminate\Foundation\Http\FormRequest;

class SurveyApprovalRequest extends FormRequest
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
            'upload_file' => ['required_if:approve,' . ApprovalState::REJECTED],
        ];
    }
}
