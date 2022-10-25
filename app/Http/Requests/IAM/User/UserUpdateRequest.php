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
            'whatsapp_numbers' => ['nullable'],
            'roleId' => ['required'],
        ];
    }
}
