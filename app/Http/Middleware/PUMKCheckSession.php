<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Session\Store;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Session;

class PUMKCheckSession
{
    protected $session;

    public function __construct(Store $session)
    {
        $this->session = $session;
    }

    public function handle($request, Closure $next)
    {
        $isLogged = config('expired.session.auto_logout_enabled');

        if (!$this->session->get('lastActivityTime')) {
            $this->session->put('lastActivityTime', time());
        } elseif (time() - $this->session->get('lastActivityTime') > config('expired.session.auto_logout_second')) {
            $this->session->forget('lastActivityTime');
            $isLogged = false;
            auth()->logout();
        }

        $isLogged == true ?
        $this->session->put('lastActivityTime', time()) : $this->session->forget('lastActivityTime');
        return $next($request);
    }

}
