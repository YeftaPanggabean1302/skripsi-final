<?php

namespace App\Http\Requests\Notification\NotificationSetting;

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
            'module' => ['required'],
            'trigger' => ['required'],
            'send_via' => ['required', 'in:email,whatsapp'],
            'to_id' => ['nullable'],
            'cc' => ['required_if:send_via,email', 'nullable'],
            'bcc' => ['required_if:send_via,email', 'nullable'],
            'subject' => ['required_if:send_via,email', 'nullable'],
            'template_namespace' => ['required_if:send_via,whatsapp', 'nullable'],
            'template_name' => ['required_if:send_via,whatsapp', 'nullable'],
            'body' => ['required'],
        ];
    }

    /**
     * Get custom messages for validator errors.
     *
     * @return array
     */
    public function messages(): array
    {
        return [
            'module' => 'Modul',
            'send_via' => 'Kirim Dengan',
            'to_id' => 'To',
            'cc' => 'CC',
            'bcc' => 'BCC',
            'subject' => 'Judul',
            'body' => 'Deskripsi',
        ];
    }

    /**
     * Handle a passed validation attempt.
     *
     * @return void
     */
    protected function passedValidation(): void
    {
        $this->merge([
            'is_whatsapp' => $this->input('send_via') === 'whatsapp' ? true : false,
            'is_email' => $this->input('send_via') === 'email' ? true : false,
        ]);
    }

    /**
     * Get the validated data from the request.
     *
     * @return array
     */
    public function validated(): array
    {
        $this->request->remove('send_via');

        return array_merge(
            parent::validated(),
            [
                'is_whatsapp' => $this->input('is_whatsapp'),
                'is_email' => $this->input('is_email'),
                'is_active' => true,
            ]
        );
    }
}
