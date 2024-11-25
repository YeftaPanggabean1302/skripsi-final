<?php

namespace App\Http\Controllers\PUMK\AuditTrail;

use App\Domain\PUMK\AuditTrail\AuditTrailModel;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;

class IndexController extends Controller
{

    public function index() {

        return Inertia::render('PUMK/AuditTrail/Index');

    }

    public function list(Request $request) {

        $query = AuditTrailModel::query()
        ->select(["audits.*", "users.name"])
        ->join("users", "users.id", "=", "audits.user_id");

        // Filter by search term if provided
        if ($request->has('search') || !empty($request->input("search"))) {

            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', '%' . $search . '%')
                    ->orWhere('url', 'like', '%' . $search . '%')
                    ->orWhere('event', 'like', '%' . $search . '%')
                    ->orWhere('ip_address', 'like', '%' . $search . '%');
            });
        }

        $data = $query->orderBy('updated_at', "DESC")->paginate($request->get('per_page', 10));

        return [
            'data' => $data
        ];

    }
}
