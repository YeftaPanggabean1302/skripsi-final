<?php

namespace App\Http\Requests\IAM\User;

use Illuminate\Foundation\Http\FormRequest;

class UserCreateRequest extends FormRequest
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
            'username' => ['required', 'unique:users'],
            'email' => ['required', 'unique:users'],
            'name' => ['required'],
            'division' => ['nullable'],
            'phone_numbers' => ['nullable'],
            'whatsapp_numbers' => ['nullable'],
            'roleId' => ['required'],
        ];
    }
}
