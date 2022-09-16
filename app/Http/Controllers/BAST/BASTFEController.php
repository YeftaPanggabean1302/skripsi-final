<?php

namespace App\Http\Controllers\BAST;

use App\Http\Controllers\Controller;
use Inertia\Inertia;
use Inertia\Response;

class BASTFEController extends Controller
{

    /**
     * Show index page
     *
     * @param DataTableRequest $request
     * @return Response
     */
    public function index(): Response
    {
        return Inertia::render('BAST/Index');
    }

    /**
     * Show detail page
     *
     * @param int $id
     * @return Response
     */
    public function show(int $id): Response
    {
        return Inertia::render('BAST/Detail');
    }

    /**
     * Show edit page
     *
     * @param int $id
     * @return Response
     */
    public function decision(int $id): Response
    {
        return Inertia::render('BAST/Decision');
    }
}
