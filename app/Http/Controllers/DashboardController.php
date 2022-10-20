<?php

namespace App\Http\Controllers;

use App\Domain\Dashboard\Applications\DashboardApplication;
use App\Http\Requests\Dashboard\DashboardFilterRequest;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __construct(private readonly DashboardApplication $dashboardApplication)
    {
    }

    /**
     * Menampilkan halaman dashboard
     *
     * @param DashboardFilterRequest|null $request
     * @return Response
     */
    public function index(DashboardFilterRequest $request = null): Response
    {
        $chart = $this->dashboardApplication->fetch($request);
        debug($chart); // TODO: remove this line after debugging.

        return Inertia::render('Dashboard', $chart);
    }
}
