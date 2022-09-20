<?php

namespace App\Http\Controllers\Legalization;

use App\Http\Controllers\Controller;
use Inertia\Inertia;
use Inertia\Response;

class LegalReviewFEController extends Controller
{

    /**
     * Show index page
     *
     * @param DataTableRequest $request
     * @return Response
     */
    public function index(): Response
    {
        return Inertia::render('Legalization/LegalReview/Index');
    }

    /**
     * Show create page
     *
     * @param DataTableRequest $request
     * @return Response
     */
    public function create(): Response
    {
        return Inertia::render('Legalization/LegalReview/Create');
    }

    /**
     * Show detail page
     *
     * @param int $id
     * @return Response
     */
    public function show(int $id): Response
    {
        return Inertia::render('Legalization/LegalReview/Detail');
    }

    /**
     * Show edit page
     *
     * @param int $id
     * @return Response
     */
    public function decision(int $id): Response
    {
        return Inertia::render('Legalization/LegalReview/Decision');
    }
}
