<?php

namespace App\Http\Controllers\PUMK\AuditTrail;

use App\Domain\PUMK\AuditTrail\AuditTrailModel;
use App\Exports\AuditTrailExport;
use App\Http\Controllers\Controller;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Maatwebsite\Excel\Facades\Excel;

class IndexController extends Controller
{

    public function index()
    {
        return Inertia::render('PUMK/AuditTrail/Index');
    }

    public function list(Request $request)
    {

        $query = AuditTrailModel::query()
            ->select([
                "users.name",
                "audits.url",
                "audits.event",
                "audits.ip_address",
                DB::raw("FORMAT(audits.created_at, 'dd/MM/yyyy HH:mm:ss') as formated_dates"),
                "audits.updated_at",
                "audits.created_at"
            ])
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

        if($request->has("start_date") || !empty($request->input("start_date"))):
            $start_date = $request->input("start_date");
            $query->where("audits.created_at", ">=", Carbon::parse($start_date)->format("Y-m-d H:i:s"));
        endif;

        if($request->has("end_date") || !empty($request->input("end_date"))):
            $end_date = $request->input("end_date");
            $query->where("audits.created_at", "<=", Carbon::parse($end_date)->addDays(1)->format("Y-m-d H:i:s"));
        endif;

        $data = $query->orderBy('updated_at', "DESC")->paginate($request->get('per_page', 10));

        return [
            'data' => $data
        ];
    }

    public function exportAuditTrail(Request $request)
    {
        $start_date = $request->get('start_date');
        $end_date = $request->get('end_date');

        $query = AuditTrailModel::query()
            ->select([
                "users.name",
                "audits.event",
                "audits.url",
                "audits.ip_address",
                DB::raw("FORMAT(audits.created_at, 'dd/MM/yyyy HH:mm:ss') as formated_dates"),
            ])
            ->join("users", "users.id", "=", "audits.user_id");

        if (!empty($start_date)) {
            $query->where("audits.created_at", ">=", Carbon::parse($start_date)->format("Y-m-d H:i:s"));
        }

        if (!empty($end_date)) {
            $query->where("audits.created_at", "<=", Carbon::parse($end_date)->addDays(1)->format("Y-m-d H:i:s"));
        }

        $data = $query->orderBy('audits.updated_at', "DESC")->get();

        return Excel::download(new AuditTrailExport($data), 'audit_trail.xlsx');
    }
}
