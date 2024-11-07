<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Session;

class PUMKCheckSession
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
        // If the user is not authenticated, log them out (session is invalid or expired)
        if (!Auth::check()) {
            // Logout the user explicitly if session is expired or invalid
            Auth::logout();

            // Clear the session data
            Session::flush();

            // Optionally, return a 419 response if it's an AJAX request, or redirect for a normal request
            if ($request->expectsJson()) {
                return response()->json(['message' => 'Session expired. You have been logged out.'], 419);
            } else {
                // Redirect to login page
                return redirect()->route('login')->with('error', 'Your session has expired. Please log in again.');
            }
        }

        return $next($request);
    }
}
