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
        // Start building the query
        $query = AuditTrailModel::query()
        ->select([
            "users.name",
            "audits.url",
            "audits.event",
            "audits.ip_address",
            DB::raw("FORMAT(audits.created_at, 'dd/MM/yyyy HH:mm:ss') as formated_dates"),
            "audits.updated_at",
            "audits.created_at",
            "audits.auditable_type",  // Add auditable_type for module mapping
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

        // Filter by start date if provided
        if ($request->has("start_date") || !empty($request->input("start_date"))) {
            $start_date = $request->input("start_date");
            $query->where("audits.created_at", ">=", Carbon::parse($start_date)->format("Y-m-d H:i:s"));
        }

        // Filter by end date if provided
        if ($request->has("end_date") || !empty($request->input("end_date"))) {
            $end_date = $request->input("end_date");
            $query->where("audits.created_at", "<=", Carbon::parse($end_date)->addDays(1)->format("Y-m-d H:i:s"));
        }

        // Filter by module if provided
        if ($request->has('modul') && !empty($request->input('modul'))) {
            $module = $request->input('modul');
            $moduleTypes = array_keys(array_filter(
            AuditTrailModel::getModuleMapping(),
            fn($moduleName) => $moduleName === $module
            ));

            if (!empty($moduleTypes)) {
            $query->whereIn('audits.auditable_type', $moduleTypes);
            }
        }

        // Sort by request if exist
        // Handle sorting, including by 'modul'
        if ($request->has('sortColumn') && !empty($request->input('sortColumn'))) {
            $sortColumn = $request->input('sortColumn');
            $sortOrder = $request->input('sortOrder', 'asc');

            if ($sortColumn === 'module') {
                // Order by module name using FIELD to map auditable_type to module name
                $moduleMapping = AuditTrailModel::getModuleMapping();
                $cases = [];
                foreach ($moduleMapping as $type => $name) {
                    $cases[] = "WHEN '{$type}' THEN '{$name}'";
                }
                $caseSql = implode(' ', $cases);
                $query->orderByRaw("(CASE audits.auditable_type {$caseSql} ELSE '' END) {$sortOrder}");
            } else {
                // Prevent SQL injection by allowing only known columns
                $allowedColumns = [
                    'name', 'url', 'event', 'ip_address', 'created_at', 'formated_dates', 'auditable_type'
                ];
                if (in_array($sortColumn, $allowedColumns)) {
                    if($sortColumn == "formated_dates"):
                        $sortColumn = "audits.created_at";
                    endif;
                    $query->orderBy($sortColumn, $sortOrder);
                } else {
                    $query->orderBy('audits.updated_at', 'DESC');
                }
            }
        } else {
            $query->orderBy('audits.updated_at', "DESC");
        }

        // Execute the query and return the paginated data
        $data = $query->paginate($request->get('per_page', 10));

        // Transform the collection to add module information
        $data->getCollection()->transform(function ($item) {
            $item->module = AuditTrailModel::getModuleNameFromAuditableType($item->auditable_type);
            return $item;
        });

        return [
            'data' => $data
        ];
    }

    // public function list(Request $request)
    // {

    //     $query = AuditTrailModel::query()
    //         ->select([
    //             "users.name",
    //             "audits.url",
    //             "audits.event",
    //             "audits.ip_address",
    //             DB::raw("FORMAT(audits.created_at, 'dd/MM/yyyy HH:mm:ss') as formated_dates"),
    //             "audits.updated_at",
    //             "audits.created_at"
    //         ])
    //         ->join("users", "users.id", "=", "audits.user_id");

    //     // Filter by search term if provided
    //     if ($request->has('search') || !empty($request->input("search"))) {

    //         $search = $request->input('search');
    //         $query->where(function ($q) use ($search) {
    //             $q->where('name', 'like', '%' . $search . '%')
    //                 ->orWhere('url', 'like', '%' . $search . '%')
    //                 ->orWhere('event', 'like', '%' . $search . '%')
    //                 ->orWhere('ip_address', 'like', '%' . $search . '%');
    //         });
    //     }

    //     if($request->has("start_date") || !empty($request->input("start_date"))):
    //         $start_date = $request->input("start_date");
    //         $query->where("audits.created_at", ">=", Carbon::parse($start_date)->format("Y-m-d H:i:s"));
    //     endif;

    //     if($request->has("end_date") || !empty($request->input("end_date"))):
    //         $end_date = $request->input("end_date");
    //         $query->where("audits.created_at", "<=", Carbon::parse($end_date)->addDays(1)->format("Y-m-d H:i:s"));
    //     endif;

    //     $data = $query->orderBy('updated_at', "DESC")->paginate($request->get('per_page', 10));

    //     return [
    //         'data' => $data
    //     ];
    // }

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
            "audits.auditable_type",  // Added auditable_type for module mapping
            DB::raw("FORMAT(audits.created_at, 'dd/MM/yyyy HH:mm:ss') as formated_dates"),
            ])
            ->join("users", "users.id", "=", "audits.user_id");

        if (!empty($start_date)) {
            $query->where("audits.created_at", ">=", Carbon::parse($start_date)->format("Y-m-d H:i:s"));
        }

        if (!empty($end_date)) {
            $query->where("audits.created_at", "<=", Carbon::parse($end_date)->addDays(1)->format("Y-m-d H:i:s"));
        }

        // Filter by module if provided
        $modul = $request->get('modul');
        if (!empty($modul)) {
            $moduleTypes = array_keys(array_filter(
            AuditTrailModel::getModuleMapping(),
            fn($moduleName) => $moduleName === $modul
            ));

            if (!empty($moduleTypes)) {
            $query->whereIn('audits.auditable_type', $moduleTypes);
            }
        }

        $data = $query->orderBy('audits.updated_at', "DESC")->get();

        // Add module information to each item in the collection
        $data = $data->map(function ($item) {
            $item->module = AuditTrailModel::getModuleNameFromAuditableType($item->auditable_type);
            return $item;
        });

        return Excel::download(new AuditTrailExport($data), 'audit_trail.xlsx');
    }
}
