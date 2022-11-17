<?php

namespace App\Http\Requests\Notification\Reminder;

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
            'name' => ['required'],
            'duration_day' => ['required', 'gte:remind_day', 'integer', 'min:1'],
            'remind_day' => ['required', 'integer', 'min:1'],
            'is_repeat' => ['boolean'],
            'every' => ['required_if:is_repeat,1'],
            'is_active' => ['boolean'],
            'send_via' => ['required', 'in:email,whatsapp'],
            'to_id' => ['nullable'],
            'cc' => ['nullable'],
            'bcc' => ['nullable'],
            'subject' => ['required_if:send_via,email'],
            'body' => ['required'],
            'template_namespace' => ['required_if:send_via,whatsapp'],
            'template_name' => ['required_if:send_via,whatsapp'],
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
            'name' => 'Nama Reminder',
            'duration_day' => 'Durasi (Hari)',
            'remind_day' => 'Reminder (Hari)',
            'is_repeat' => 'Repeat',
            'every' => 'Every',
            'is_active' => 'Status',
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
            'is_repeat' => $this->has('is_repeat') ? $this->input('is_repeat') : false,
            'is_active' => $this->has('is_active') ? $this->input('is_active') : false,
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
        return array_merge(
            parent::validated(),
            [
                'is_repeat' => $this->input('is_repeat'),
                'is_active' => $this->input('is_active'),
                'every' => $this->input('is_repeat') ? $this->input('every') : null,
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
