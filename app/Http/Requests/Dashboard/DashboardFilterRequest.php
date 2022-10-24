<?php

namespace App\Http\Requests\Dashboard;

use Illuminate\Foundation\Http\FormRequest;

class DashboardFilterRequest extends FormRequest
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
            'year' => ['required', 'numeric'],
            'period' => ['nullable', 'string'],
            'sub_period' => ['nullable', 'string'],
            'proposal_total' => ['nullable', 'boolean'],
            'paid_proposal_total' => ['nullable', 'boolean'],
            'proposal_phase_percentage' => ['nullable', 'boolean'],
            'paid_commitment_percentage' => ['nullable', 'boolean'],
            'commitment_budget_chart' => ['nullable', 'boolean'],
            'paid_proposal_by_stakeholder_chart' => ['nullable', 'boolean'],
            'paid_proposal_by_province_chart' => ['nullable', 'boolean'],
        ];
    }
}
