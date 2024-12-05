<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Session;

class PUMKCheckSessionRequest
{
    /**
     * Handle an incoming request.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \Closure(\Illuminate\Http\Request): (\Illuminate\Http\Response|\Illuminate\Http\RedirectResponse)  $next
     * @return \Illuminate\Http\Response|\Illuminate\Http\RedirectResponse
     */
    public function handle(Request $request, Closure $next)
    {

        $inactive = 120 * 60; // 120 minutes
        if (session()->has('last_activity') && time() - session('last_activity') > $inactive) {
            Auth::logout(); // Log the user out
            session()->flush(); // Clear the session data
            session()->regenerate(); // Regenerate the session
        }
        session(['last_activity' => time()]); // Update last activity time


        return $next($request);
    }
}
