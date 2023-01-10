<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;

class AddHeaderSecurityMiddleware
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
        $response = $next($request);
        $response->header('Strict-Transport-Security', 'max-age=' . Carbon::now()->subYears(1)->diffInSeconds());
        $response->header('X-Permitted-Cross-Domain-Policies', 'none');
        $response->header('Referrer-Policy', 'no-referrer-when-downgrade');
        $response->header('Clear-Site-Data', "'cache', 'storage'");

        return $response;
    }
}
