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
            'duration_day' => ['required'],
            'remind_day' => ['required'],
            'is_repeat' => ['required'],
            'every' => ['required'],
            'is_active' => ['required'],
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
            'name' => 'Nama Reminder',
            'duration_day' => 'Durasi (Hari)',
            'remind_day' => 'Reminder (Hari)',
            'is_repeat' => 'Repeat',
            'every' => 'Every',
            'is_active' => 'Status',
        ];
    }
}
