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
            'beneficiary_number' => ['required', 'string', 'unique:beneficiaries,beneficiary_number,'.$this->id],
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

    /**
     * Get custom attributes for validator errors.
     *
     * @return array
     */
    public function attributes()
    {
        return [
            'beneficiary_number' => 'Nomor',
            'company_name' => 'Nama Penerima Bantuan',
            'address' => 'Alamat',
            'pic_name1' => 'Nama PIC 1',
            'pic_name2' => 'Nama PIC 2',
            'position1' => 'Jabatan PIC 1',
            'position2' => 'Jabatan PIC 2',
            'bank_ref_name' => 'Nama Akun',
            'bank_name' => 'Nama Bank',
            'bank_account_number' => 'Nomor Rekening',
            'bank_branch_office' => 'Cabang',
        ];
    }
}
