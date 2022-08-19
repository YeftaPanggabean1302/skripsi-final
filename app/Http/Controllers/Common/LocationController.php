<?php

namespace App\Http\Controllers\Common;

use App\Domain\MasterData\Services\LocationService;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class LocationController extends Controller
{
    public function __construct(
        private LocationService $locationService,
    )
    {

    }

    public function search(Request $request)
    {
        $request->validate([
            'search' => ['required', 'string'],
        ]);

        $this->locationService->search($request->search);
    }
}
