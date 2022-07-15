<?php

namespace App\Http\Requests\Auth;

use Adldap\Laravel\Facades\Adldap;
use Illuminate\Auth\Events\Lockout;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class LoginRequest extends FormRequest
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
            'email' => ['required', 'string', 'email'],
            'password' => ['required', 'string'],
        ];
    }

    public function authenticate()
    {
        $this->ensureIsNotRateLimited();

        if (config('ldap.ldap_on')) {
            $this->validateInLdap();
        } else {
            $this->validateInDb();
        }

        RateLimiter::clear($this->throttleKey());
    }

    private function ensureIsNotRateLimited()
    {
        if (!RateLimiter::tooManyAttempts($this->throttleKey(), 5)) {
            return;
        }

        event(new Lockout($this));

        $seconds = RateLimiter::availableIn($this->throttleKey());

        throw ValidationException::withMessages([
            'email' => trans('auth.throttle', [
                'seconds' => $seconds,
                'minutes' => ceil($seconds / 60),
            ]),
        ]);
    }

    private function throttleKey(): string
    {
        return Str::lower($this->input('email')) . '|' . $this->ip();
    }

    private function validateInDb(): void
    {
        if (!Auth::attempt($this->only('email', 'password'))) {
            $this->failedMessage();
        }
    }

    private function validateInLdap(): void
    {
        if (!Adldap::auth()->attempt($this->email, $this->password, true)) {
            $this->failedMessage();
        }

        $this->validateInDb();
    }

    private function failedMessage(): ValidationException
    {
        RateLimiter::hit($this->throttleKey());

        throw ValidationException::withMessages([
            'email' => trans('auth.failed'),
        ]);
    }
}
