<?php

namespace App\Http\Requests\MasterData;

use Illuminate\Foundation\Http\FormRequest;

class BeneficiaryUpdateRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     *
     * @return bool
     */
    public function authorize()
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array
     */
    public function rules()
    {
        return [
            'beneficiary_number' => ['required', 'string'],
            'company_name' => ['required', 'string', 'max:100'],
            'address' => ['required', 'string', 'max:100'],
            'pic_name1' => ['required', 'string', 'max:100'],
            'pic_name2' => ['string', 'max:100'],
            'position1' => ['required', 'string', 'max:100'],
            'position2' => ['string', 'max:100'],
            'bank_ref_name' => ['string', 'max:100'],
            'bank_name' => ['string', 'max:100'],
            'bank_account_number' => ['string', 'max:30'],
            'bank_branch_office' => ['string'],
        ];
    }
}
