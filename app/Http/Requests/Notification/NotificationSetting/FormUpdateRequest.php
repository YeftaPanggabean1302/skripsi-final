<?php

namespace App\Http\Requests\Notification\NotificationSetting;

use App\Domain\Notification\Enums\ModuleName;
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
            'sub_module' => ['required_if:module,' . ModuleName::PROPOSAL],
            'is_trigger' => ['boolean'],
            'trigger_status' => ['required_if:is_trigger,true'],
            'subject' => ['required'],
            'body' => ['required'],
            'reminder_id' => ['required'],
            'is_whatsapp' => ['boolean'],
            'is_email' => ['boolean'],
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
            'sub_module' => 'Sub Modul',
            'is_trigger' => 'Trigger',
            'trigger_status' => 'Trigger Status',
            'subject' => 'Subject',
            'body' => 'Body',
            'reminder_id' => 'Reminder',
            'is_whatsapp' => 'Notif WhatsApp',
            'is_email' => 'Notif Email',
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
            'sub_module' => $this->has('sub_module') ? $this->input('sub_module') : null,
            'trigger_status' => $this->has('trigger_status') ? $this->input('trigger_status') : null,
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
                'sub_module' => $this->input('sub_module'),
                'trigger_status' => $this->input('trigger_status'),
            ]
        );
    }
}
