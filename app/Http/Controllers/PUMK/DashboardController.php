<?php

namespace App\Http\Controllers\PUMK;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\File;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        return Inertia::render('PUMK/Dashboard/Index', []);
    }


    public function getTopoJsonIndonesia(): JsonResponse
    {

        $filePath = public_path("pumk_resource/maps/indonesia.topojson");

        // Check if the file exists
        if (!File::exists($filePath)) {
            return response()->json(['error' => 'File not found'], 404);
        }

        // Read the file contents
        $fileContents = File::get($filePath);

        // Return the contents as a JSON response
        return response()->json(json_decode($fileContents));
    }
}
