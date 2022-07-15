<?php
namespace App\Http\Controllers\Main;

use App\Http\Controllers\Controller;
use Inertia\Inertia;

class MainController extends Controller
{
    public function index()
    {
        return redirect('/dashboard');
    }

    public function serverError()
    {
        return Inertia::render('ServerError');
    }

    public function notFoundError()
    {
        return Inertia::render('NotFoundError');
    }

    public function forbiddenError()
    {
        return Inertia::render('ForbiddenError');
    }
}
