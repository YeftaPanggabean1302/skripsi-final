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

        if (config('app.debug') && config('debugbar.enabled')) {
            return $response;
        }

        $response->header('Strict-Transport-Security', 'max-age=' . Carbon::now()->subYears(1)->diffInSeconds());
        $response->header('X-Permitted-Cross-Domain-Policies', 'none');
        $response->header('Referrer-Policy', 'no-referrer-when-downgrade');
        $response->header('Content-Security-Policy', "default-src 'self'; img-src 'self'; font-src *; style-src 'self' 'unsafe-inline'; script-src *; worker-src 'self' blob: ;");
        $response->header('Clear-Site-Data', '"cache"');
        $response->header('Cross-Origin-Embedder-Policy', 'require-corp');
        $response->header('Cross-Origin-Opener-Policy', 'same-site');
        $response->header('Cross-Origin-Resource-Policy', 'same-site');
        $response->header('Access-Control-Allow-Origin', config('app.url'));

        return $response;
    }
}
