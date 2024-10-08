<?php

namespace App\Http\Controllers;

use App\Domain\Dashboard\Applications\DashboardApplication;
use App\Domain\IAM\Services\PermissionService;
use App\Http\Requests\Dashboard\DashboardFilterRequest;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __construct(
        private readonly DashboardApplication $dashboardApplication,
        private readonly PermissionService $permissionService
    ) {}

    /**
     * Menampilkan halaman dashboard
     *
     * @param DashboardFilterRequest|null $request
     * @return Responses
     */
    public function index(DashboardFilterRequest $request): Response
    {
        $user = Auth::user();
        $role = $user->role;
        $permissions = $role->permissions->pluck('key')->toArray();
        $chart = $this->dashboardApplication->fetch($request, $permissions);

        return Inertia::render('Dashboard', [
            'chart' => $chart,
            'permissions' => $permissions
        ]);
    }

    public function landing(): Response
    {
        $user = Auth::user();
        $role = $user->role;
        $permissions = $role->permissions->pluck('key')->toArray();
        return Inertia::render('Landing', [
            'permissions' => $permissions
        ]);
    }
}
