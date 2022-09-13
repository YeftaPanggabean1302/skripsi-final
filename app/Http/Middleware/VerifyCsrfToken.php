<?php

namespace App\Http\Middleware;

use Illuminate\Foundation\Http\Middleware\VerifyCsrfToken as Middleware;

class VerifyCsrfToken extends Middleware
{
    /**
     * The URIs that should be excluded from CSRF verification.
     *
     * @var array
     */
    protected $except = [
        // Fix: only attachment route not validate csrf-token, because if not reload the page csrf-token has expired (419)
        '/commons/attachment/*',
    ];
}
