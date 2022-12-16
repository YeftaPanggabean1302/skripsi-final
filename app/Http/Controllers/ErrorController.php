<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use Inertia\Response;

class ErrorController extends Controller
{
    /**
     * Menampilkan halaman 500
     *
     * @return Response
     */
    public function serverError()
    {
        return Inertia::render('ServerError');
    }

    /**
     * Menampilkan halaman 404
     *
     * @return Response
     */
    public function notFoundError()
    {
        return Inertia::render('NotFoundError');
    }

    /**
     * Menampilkan halaman 403
     *
     * @return Response
     */
    public function forbiddenError()
    {
        return Inertia::render('ForbiddenError');
    }
}
