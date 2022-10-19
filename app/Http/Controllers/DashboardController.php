<?php

namespace App\Http\Controllers;

use App\Domain\Dashboard\Applications\DashboardApplication;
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
     * @return Response
     */
    public function index(): Response
    {
        return Inertia::render('Dashboard');
    }
}
