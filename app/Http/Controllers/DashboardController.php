<?php

namespace App\Http\Controllers;

use App\Domain\Dashboard\Applications\DashboardApplication;
use App\Domain\IAM\Services\PermissionService;
use App\Http\Requests\Dashboard\DashboardFilterRequest;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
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
        $dash_data = DB::table('proposals')
            ->join('locations', 'locations.id', '=', 'proposals.location_id')
            ->select(DB::raw('proposals.type,
                       	sum (number_of_beneficiary) number_of_beneficiary,
                       	sum (proposed_budget) proposed_budget,
                       	sum (approved_budget) approved_budget,
                       	locations.city,
                       	locations.province'))
            ->where('type','=', 'TJSL')
            ->where('phase', '=', 'DONE')
            ->groupBy('locations.province', 'proposals.type','locations.city')
            ->orderBy('locations.province')
            ->get()
        ;
        $permissions = $role->permissions->pluck('key')->toArray();
        return Inertia::render('Landing', [
            'permissions' => $permissions,
            'dash_data' => $dash_data
        ]);
    }
}
