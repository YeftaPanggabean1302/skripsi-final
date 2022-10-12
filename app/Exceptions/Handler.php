<?php

namespace App\Exceptions;

use Illuminate\Auth\AuthenticationException;
use Illuminate\Foundation\Exceptions\Handler as ExceptionHandler;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;
use Throwable;

class Handler extends ExceptionHandler
{
    /**
     * A list of the exception types that are not reported.
     *
     * @var array
     */
    protected $dontReport = [
        AuthenticationException::class,
        ForbiddenException::class,
        NotFoundHttpException::class,
    ];

    /**
     * A list of the inputs that are never flashed for validation exceptions.
     *
     * @var array
     */
    protected $dontFlash = [
        'password',
        'password_confirmation',
    ];

    /**
     * Register the exception handling callbacks for the application.
     *
     * @return void
     */
    public function register()
    {
        $this->reportable(function (Throwable $e) {
            if (app()->bound('sentry')) {
                app('sentry')->captureException($e);
            }
        });

        if (app()->environment(['staging', 'production'])) {
            $this->renderable(function (NotFoundHttpException $e, $request) {
                if ($request->is('js/*') || $request->is('css/*')) {
                    return response(null, 404);
                }

                return redirect('/404');
            });

            $this->renderable(function (ForbiddenException $e, $request) {
                return redirect('/403');
            });

            $this->renderable(function (AuthenticationException $e, $request) {
                return redirect()->route('login');
            });
        }
    }
}
