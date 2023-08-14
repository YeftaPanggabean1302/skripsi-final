<?php

namespace App\Http\Controllers\Auth;

use App\Domain\ActivityLog\Models\LoginActivity;
use App\Domain\IAM\Models\User;
use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\LoginRequest;
use App\Providers\RouteServiceProvider;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class LoginController extends Controller
{
    public function __construct()
    {
        $this->middleware(['guest', 'inertia.authentication'])->except('logout');
    }

    /**
     * Menampilkan halaman login
     *
     * @return Response
     */
    public function showLoginForm(): Response
    {
        return Inertia::render('Login');
    }

    /**
     * Submit form login
     *
     * @param LoginRequest $request
     * @return \Illuminate\Http\RedirectResponse
     */
    public function login(LoginRequest $request): \Illuminate\Http\RedirectResponse
    {
        $request->authenticate();
        $request->session()->regenerate();

        LoginActivity::newInsert();

        return redirect()->intended(RouteServiceProvider::HOME);
    }

    /**
     * Submit auth logout
     *
     * @param Request $request
     * @return \Illuminate\Http\RedirectResponse|\Illuminate\Routing\Redirector
     */
    public function logout(Request $request): \Illuminate\Http\RedirectResponse|\Illuminate\Routing\Redirector
    {
        LoginActivity::newInsert('logout');
        Auth::guard('web')->logout();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect('/');
    }

    /**
     * Force logout user from other device
     *
     * @param string $username
     * @return \Illuminate\Http\RedirectResponse|\Illuminate\Routing\Redirector
     */
    public function forceLogout($username): \Illuminate\Http\RedirectResponse|\Illuminate\Routing\Redirector
    {
        $user = User::where('username', $username)->firstOrFail();
        DB::table('sessions')->where('user_id', $user->id)->delete();

        return redirect('/');
    }
}
