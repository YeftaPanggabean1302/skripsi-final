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
            'phone_numbers' => ['required_if:is_phone_whatsapp,true'],
            'is_phone_whatsapp' => ['boolean'],
            'whatsapp_number' => ['required_if:is_phone_whatsapp,false'],
            'roleId' => ['required'],
            'isActive' => ['nullable', 'boolean'],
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
                'whatsapp_number' => $this->input('is_phone_whatsapp')
                    ? $this->input('phone_numbers')
                    : $this->input('whatsapp_number'),
            ]
        );
    }
}
