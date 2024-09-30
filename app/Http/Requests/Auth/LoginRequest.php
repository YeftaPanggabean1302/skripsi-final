<?php

namespace App\Http\Requests\Auth;

use Adldap\Auth\BindException;
use Adldap\Auth\PasswordRequiredException;
use Adldap\Auth\UsernameRequiredException;
use Adldap\Laravel\Facades\Adldap;
use App\Domain\IAM\Models\User;
use Illuminate\Auth\Events\Lockout;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class LoginRequest extends FormRequest
{
    /**
     * Inject data user yang valid, akan dimasukkan ke variable ini
     *
     * @var User|null
     */
    private User|null $user_login;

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
            'username' => ['required', 'string'],
            'password' => ['required', 'string']
        ];
    }

    /**
     * Cek validasi user login
     *
     * @return void
     * @throws BindException
     * @throws PasswordRequiredException
     * @throws UsernameRequiredException
     */
    public function authenticate(): void
    {
        $this->ensureIsNotRateLimited();

        // if (config('smi.ldap_auth')) {
        //     $this->validateInLdap();
        // } else {
            $this->validateInDb(true);
        // }

        $this->checkSessionUserHasLogged();

        Auth::guard()->loginUsingId($this->user_login->id ?? null, $this->filled('remember'));

        RateLimiter::clear($this->throttleKey());
    }

    /**
     * Mengaktifkan blocking login 1 menit jika auth gagal selama 5x
     *
     * @return void
     */
    private function ensureIsNotRateLimited(): void
    {
        if (!RateLimiter::tooManyAttempts($this->throttleKey(), 5)) {
            return;
        }

        event(new Lockout($this));

        $seconds = RateLimiter::availableIn($this->throttleKey());

        throw ValidationException::withMessages([
            'username' => trans('auth.throttle', [
                'seconds' => $seconds,
                'minutes' => ceil($seconds / 60),
            ]),
        ]);
    }

    /**
     * Key unique berdasarkan username & ip untuk blocking more submit
     *
     * @return string
     */
    private function throttleKey(): string
    {
        return Str::lower($this->input('username')) . '|' . $this->ip();
    }

    /**
     * Validasi user di database
     *
     * @param bool $withPassword
     * @return void
     */
    private function validateInDb(bool $withPassword = false): void
    {
        $this->user_login = User::active()
            ->whereUsername($this->input('username'))
            ->first();

        if ($withPassword && $this->user_login && !Hash::check($this->input('password'), $this->user_login->password)) {
            $this->failedMessage();
        }

        if (!$this->user_login) {
            $this->failedMessage(trans('auth.user-not-active'));
        }
    }

    /**
     * Validasi user di server LDAP
     *
     * @return void
     * @throws BindException
     * @throws PasswordRequiredException
     * @throws UsernameRequiredException
     */
    private function validateInLdap(): void
    {
        if (!Adldap::auth()->attempt($this->input('username'), $this->password, true)) {
            $this->failedMessage();
        }

        $this->validateInDb();
    }

    /**
     * Menampilkan pesan gagal & menambah hit per submit
     *
     * @param string|null|null $message
     * @return void
     */
    private function failedMessage(string|null $message = null): void
    {
        RateLimiter::hit($this->throttleKey());

        throw ValidationException::withMessages([
            'username' => $message ?? trans('auth.failed'),
        ]);
    }

    /**
     * Check session database if user id is logged in
     *
     * @return void
     */
    private function checkSessionUserHasLogged(): void
    {
        if (config('smi.mode_single_login')) {
            $isLogged = DB::table('sessions')
                ->where('user_id', $this->user_login->id)
                ->orderByDesc('last_activity')
                ->first();

            if ($isLogged) {
                $lastActivity = Carbon::createFromTimestamp($isLogged->last_activity)->addMinutes(config('session.lifetime'))->getTimestamp();
                if ($lastActivity >= time()) {
                    throw ValidationException::withMessages([
                        'username' => trans('auth.user-has-logged'),
                    ]);
                } else {
                    DB::table('sessions')->where('user_id', $this->user_login->id)->delete();
                }
            }
        }
    }
}
