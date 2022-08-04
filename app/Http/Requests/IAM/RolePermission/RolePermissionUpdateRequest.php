<?php

namespace App\Http\Requests\IAM\RolePermission;

use Illuminate\Foundation\Http\FormRequest;

class RolePermissionUpdateRequest extends FormRequest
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
            'roleName' => ['required', 'unique:roles,name,' . $id],
            'groupPermissions' => ['required', 'array'],
        ];
    }
}
