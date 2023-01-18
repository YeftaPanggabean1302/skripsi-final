<?php

namespace App\Http\Requests\Notification\WhatsappTemplate;

use Illuminate\Foundation\Http\FormRequest;

class FormCreateRequest extends FormRequest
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
            'namespace' => 'required',
            'name' => 'required',
            'is_active' => 'boolean',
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
            'namespace' => 'Template Namespace',
            'name' => 'Template Name',
            'is_active' => 'Status'
        ];
    }
}
