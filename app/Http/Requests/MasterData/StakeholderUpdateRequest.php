<?php

namespace App\Http\Requests\MasterData;

use Illuminate\Foundation\Http\FormRequest;

class StakeholderUpdateRequest extends FormRequest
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
            'title' => ['required'],
            'name' => ['required'],
            'department' => ['required'],
            'scr' => ['required'],
            'institution' => ['nullable'],
            'directorate' => ['nullable'],
            'address' => ['required'],
            'scr_division' => ['required'],
            'stakeholder_group' => ['required'],
            'proposer' => ['required'],
            'phone1' => ['required', 'numeric'],
            'phone2' => ['nullable', 'numeric'],
            'phone3' => ['nullable', 'numeric'],
            'phone4' => ['nullable', 'numeric'],
            'fax1' => ['nullable'],
            'fax2' => ['nullable'],
            'mobile' => ['required', 'numeric'],
            'email1' => ['required'],
            'email2' => ['nullable'],
            'email3' => ['nullable'],
            'email4' => ['nullable'],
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
            'title' => 'Gelar',
            'name' => 'CP Stakeholder',
            'department' => 'Jabatan',
            'scr' => 'SCR',
            'institution' => 'Institusi',
            'directorate' => 'Direktorat',
            'address' => 'Alamat',
            'scr_division' => 'SCR Divisi',
            'stakeholder_group' => 'Grup Stakeholder',
            'proposer' => 'Nama Pengusul',
            'phone1' => 'Nomor Telepon',
            'phone2' => 'Nomor Telepon',
            'phone3' => 'Nomor Telepon',
            'phone4' => 'Nomor Telepon',
            'fax1' => 'Fax',
            'fax2' => 'Fax',
            'mobile' => 'Nomor HP',
            'email1' => 'Email',
            'email2' => 'Email',
            'email3' => 'Email',
            'email4' => 'Email',
        ];
    }
}
