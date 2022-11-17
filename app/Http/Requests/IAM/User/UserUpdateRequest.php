<?php

namespace App\Http\Requests\IAM\User;

use Illuminate\Foundation\Http\FormRequest;

class UserUpdateRequest extends FormRequest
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
        $id = $this->route('id');

        return [
            'username' => ['required', 'unique:users,username,' . $id],
            'email' => ['required', 'unique:users,email,' . $id],
            'name' => ['required'],
            'division' => ['nullable'],
            'phone_numbers' => ['nullable'],
            'whatsapp_number' => ['nullable'],
            'roleId' => ['required'],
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
            'username' => 'Username',
            'email' => 'Email',
            'name' => 'Nama',
            'division' => 'Divisi',
            'phone_numbers' => 'Nomor Telepon',
            'whatsapp_number' => 'Nomor Whatsapp',
            'roleId' => 'Peranan',
        ];
    }
}
