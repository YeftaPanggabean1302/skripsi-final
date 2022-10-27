<?php

namespace App\Http\Requests\Notification\NotificationSetting;

use Illuminate\Foundation\Http\FormRequest;

class FormUpdateRequest extends FormRequest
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
            'is_active' => ['boolean'],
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
            'is_active' => 'Status',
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
            'to_id' => !empty($this->input('to_id')) ? $this->input('to_id') : null,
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
                'to_id' => $this->input('to_id'),
                'is_whatsapp' => $this->input('is_whatsapp'),
                'is_email' => $this->input('is_email'),
                ...$this->changeValueIfWhatsappActived(),
                ...$this->changeValueIfEmailActived(),
            ]
        );
    }

    /**
     * Change values if whatsapp is active
     *
     * @return array
     */
    private function changeValueIfWhatsappActived(): array
    {
        return [
            'cc' => !$this->input('is_whatsapp') ? $this->input('cc') : null,
            'bcc' => !$this->input('is_whatsapp') ? $this->input('bcc') : null,
            'subject' => !$this->input('is_whatsapp') ? $this->input('subject') : null,
        ];
    }

    /**
     * Change values if email is active
     *
     * @return array
     */
    private function changeValueIfEmailActived(): array
    {
        return [
            'template_namespace' => !$this->input('is_email') ? $this->input('template_namespace') : null,
            'template_name' => !$this->input('is_email') ? $this->input('template_name') : null,
        ];
    }
}
