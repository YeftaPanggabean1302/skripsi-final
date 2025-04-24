<?php

namespace App\Http\Controllers\PUMK\MasterData\Notifikasi;

use App\Domain\PUMK\MasterData\Models\HistoryLogModels;
use App\Domain\PUMK\MasterData\Models\NotificationPUMK;
use App\Domain\PUMK\MasterData\Traits\LogHistoryTraits;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Illuminate\Support\Facades\Log;

class IndexController extends Controller
{
    use LogHistoryTraits;

    public function index()
    {
        return Inertia::render('PUMK/MasterData/Notifikasi/Index');
    }

    public function list(Request $request)
    {
        $query = NotificationPUMK::query()->select([
            "notification_pumk.id",
            "media",
            "modul",
            "subject",
            "trigger",
            "schedule",
            "due",
            "notification_pumk.updated_at",
            "notification_status_pumk.status"
        ])->join("notification_status_pumk", "notification_status_pumk.id", "=", "notification_pumk.is_active");

        // Filter by search term if provided
        if ($request->has('search') && !empty($request->input("search"))) {
            $query->where(function ($q) use ($request) {
                $q->where('media', 'like', '%' . $request->input("search") . '%')
                    ->orWhere('modul', 'like', '%' . $request->input("search") . '%')
                    ->orWhere('subject', 'like', '%' . $request->input("search") . '%')
                    ->orWhere('trigger', 'like', '%' . $request->input("search") . '%');
            });
        }

        // Filter by status if provided
        if ($request->has('status') && !empty($request->input('status'))) {
            $query->where('notification_status_pumk.id', $request->input('status'));
        }

        // Filter by media if provided
        if ($request->has('status_media') && !empty($request->input('status_media'))) {
            $query->where('media', $request->input('status_media'));
        }

        // Sort by request if exist
        if ($request->has('sortColumn') && !empty($request->input('sortColumn'))) {
            $sortColumn = $request->input('sortColumn');
            if($sortColumn == "modul_formatted") {
                $sortColumn = "modul";
            }
            $query->orderBy($sortColumn, $request->input("sortOrder"));
        } else {
            $query->orderBy('notification_pumk.updated_at', "DESC");
        }

        $data = $query->paginate($request->get('per_page', 10));

        // Format module names in the results
        $data->through(function ($item) {
            $moduleFormatMap = [
                'fpkk' => 'FPKK',
                'pks' => 'PKS',
                'spm_pum' => 'SPM/PUM',
            ];

            $item->modul_formatted = $moduleFormatMap[$item->modul] ?? $item->modul;

            return $item;
        });

        return [
            'data' => $data
        ];
    }

    public function create()
    {
        return Inertia::render('PUMK/MasterData/Notifikasi/Create');
    }

    public function edit($id)
    {
        // Get data Notification
        $data = NotificationPUMK::find($id);

        if (empty($data)) return redirect()->route('pumk.notifikasi.index')->with('error', 'Data not found!');

        // Formated Data
        $formattedDetails = [
            "media"    => $data->media,
            "modul"   => $data->modul,
            "subject" => $data->subject,
            "trigger" => $data->trigger,
            "schedule" => $data->schedule,
            "due" => json_decode($data->due),
            "to" => $data->to,
            "cc" => $data->cc,
            "bcc" => $data->bcc,
            "message" => $data->message,
        ];

        return Inertia::render('PUMK/MasterData/Notifikasi/Edit', [
            "form"      => $formattedDetails,
            "status"    => $data->is_active,
            "id"        => $id,
        ]);
    }

    public function store(Request $request)
    {
        $formData = $request->input("form");
        $status = $request->input("status");
        $curUser = Auth::user();

        // Get Active Media
        $media = $formData["form"]["media"];
        $listMedia = array_column($media, "value");

        if (empty($media)) return;

        // Loops data
        foreach ($listMedia as $key => $value) :

            $dataToSave[$key] = [
                "media" => $value,
                "modul" => $formData["form"][$value][0]["modul"],
                "subject" => $formData["form"][$value][0]["subject"],
                "trigger" => $formData["form"][$value][0]["trigger"],
                "schedule" => $formData["form"][$value][0]["schedule"],
                "is_active" => $status,
                "created_by" => $curUser->id,
                "updated_by" => $curUser->id,
                "message" => ($value == "system") ? $formData["form"][$value][0]["body_notifikasi"] : $formData["form"][$value][0]["body_email"],
            ];

            if ($value == "system") {
                $dataToSave[$key]["to"] = "-";
                $dataToSave[$key]["cc"] = "-";
                $dataToSave[$key]["bcc"] = "-";
            } else {
                $dataToSave[$key]["to"] = empty($formData["form"][$value][0]["to"]) ? "-" : $formData["form"][$value][0]["to"];
                $dataToSave[$key]["cc"] = empty($formData["form"][$value][0]["cc"]) ? "-" : $formData["form"][$value][0]["cc"];
                $dataToSave[$key]["bcc"] = empty($formData["form"][$value][0]["bcc"]) ? "-" : $formData["form"][$value][0]["bcc"];
            }

            // Saparate if the schedule is weekly or monthly
            if ($formData["form"][$value][0]["schedule"] == "weekly") {
                $dataToSave[$key]["due"] = json_encode(array_column($formData["due_date"]["weekly"][$value], "value"));
            }

            if ($formData["form"][$value][0]["schedule"] == "monthly") {
                $dataToSave[$key]["due"] = json_encode(array_column($formData["due_date"]["monthly"][$value], "value"));
            }

            if ($formData["form"][$value][0]["schedule"] == "d+" || $formData["form"][$value][0]["schedule"] == "d-") {
                $dataToSave[$key]["due"] = json_encode([$formData["form"][$value][0]["due_date"]]);
            }

        endforeach;

        DB::beginTransaction();

        try {
            // Save the data and get the IDs
            foreach ($dataToSave as $data) {
                $notification = NotificationPUMK::create($data);

                // Save Log
                $statusText = '';
                switch ($status) {
                    case 1:
                        $statusText = 'active';
                        break;
                    case 2:
                        $statusText = 'inactive';
                        break;
                    case 3:
                        $statusText = 'draft';
                        break;
                }
                $this->saveLog('notification_pumk', $notification->id, "create new record status : " . $statusText, $curUser->id);
            }

            // Commit Transaction
            DB::commit();

            return redirect()->route("pumk.notifikasi.index")->with('success', 'Data saved successfully!');
        } catch (\Throwable $th) {
            // Rollback Transaction
            DB::rollback();
            Log::error('Error saving Notifikasi PUMK: ' . $th->getMessage());
            return redirect()->route('pumk.notifikasi.index')->with('error', 'Something went wrong!');
        };
    }

    public function update(Request $request) {

        $formData = $request->input("form");
        $status = $request->input("status");
        $curUser = Auth::user();
        $id = $request->input("id");

        // Get Active Media
        $media = $formData["form"]["media"];
        $listMedia = array_column($media, "value");

        if (empty($media)) return;

        // Loops data
        foreach ($listMedia as $key => $value) :

            $dataToSave[$key] = [
                "media" => $value,
                "modul" => $formData["form"][$value][0]["modul"],
                "subject" => $formData["form"][$value][0]["subject"],
                "trigger" => $formData["form"][$value][0]["trigger"],
                "schedule" => $formData["form"][$value][0]["schedule"],
                "is_active" => $status,
                "updated_by" => $curUser->id,
                "message" => ($value == "system") ? $formData["form"][$value][0]["body_notifikasi"] : $formData["form"][$value][0]["body_email"],
            ];

            if ($value == "system") {
                $dataToSave[$key]["to"] = "-";
                $dataToSave[$key]["cc"] = "-";
                $dataToSave[$key]["bcc"] = "-";
            } else {
                $dataToSave[$key]["to"] = empty($formData["form"][$value][0]["to"]) ? "-" : $formData["form"][$value][0]["to"];
                $dataToSave[$key]["cc"] = empty($formData["form"][$value][0]["cc"]) ? "-" : $formData["form"][$value][0]["cc"];
                $dataToSave[$key]["bcc"] = empty($formData["form"][$value][0]["bcc"]) ? "-" : $formData["form"][$value][0]["bcc"];
            }

            // Saparate if the schedule is weekly or monthly
            if ($formData["form"][$value][0]["schedule"] == "weekly") {
                $dataToSave[$key]["due"] = json_encode(array_column($formData["due_date"]["weekly"][$value], "value"));
            }

            if ($formData["form"][$value][0]["schedule"] == "monthly") {
                $dataToSave[$key]["due"] = json_encode(array_column($formData["due_date"]["monthly"][$value], "value"));
            };

            if ($formData["form"][$value][0]["schedule"] == "d+" || $formData["form"][$value][0]["schedule"] == "d-") {
                $dataToSave[$key]["due"] = json_encode([$formData["form"][$value][0]["due_date"]]);
            }
        endforeach;

        DB::beginTransaction();

        try {
            // Save the data and get the IDs
            foreach ($dataToSave as $data) {
                $notification = NotificationPUMK::find($id);
                $notification->update($data);

                // Save Log
                $statusText = '';
                switch ($status) {
                    case 1:
                        $statusText = 'active';
                        break;
                    case 2:
                        $statusText = 'inactive';
                        break;
                    case 3:
                        $statusText = 'draft';
                        break;
                }
                $this->saveLog('notification_pumk', $notification->id, "update record status : " . $statusText, $curUser->id);
            }

            // Commit Transaction
            DB::commit();

            return redirect()->route("pumk.notifikasi.index")->with('success', 'Data updated successfully!');
        } catch (\Throwable $th) {
            // Rollback Transaction
            DB::rollback();
            Log::error('Error updating Notifikasi PUMK: ' . $th->getMessage());
            return redirect()->route('pumk.notifikasi.index')->with('error', 'Something went wrong!');
        };
    }

    public function detail($id)
    {

        // Details
        $data = NotificationPUMK::find($id);

        if (empty($data)) return redirect()->route('pumk.notifikasi.index')->with('error', 'Data not found!');

        // Create logs
        $this->auditCustomLog(NotificationPUMK::class, "Open Detail Tab", $id);

        $formattedDetails = [
            "id"        => $data->id,
            "status"    => $data->status->status,
            "media"     => $data->media,
            "modul"     => $data->modul,
            "subject"   => $data->subject,
            "trigger"   => $data->trigger,
            "schedule"  => $data->schedule,
            "to"        => $data->to,
            "cc"        => $data->cc,
            "bcc"       => $data->bcc,
            "message"   => $data->message,
        ];

        return Inertia::render('PUMK/MasterData/Notifikasi/Detail', [
            "details" => $formattedDetails,
        ]);
    }

    public function activate($id)
    {
        $curUser = Auth::user();
        $data = NotificationPUMK::find($id);

        if (empty($data)) return redirect()->route('pumk.notifikasi.index')->with('error', 'Data not found!');

        DB::beginTransaction();

        try {
            $data->is_active = ($data->is_active == 1) ? 2 : 1;
            $data->updated_by = $curUser->id;
            $data->save();

            // Save Log
            $this->saveLog('notification_pumk', $id, ($data->is_active == 1) ? "Notifikasi Di Non Aktifkan" : "Notifikasi Di Aktifkan", $curUser->id);

            // Commit Transaction
            DB::commit();

            return redirect()->route("pumk.notifikasi.index")->with('success', 'Data updated successfully!');
        } catch (\Throwable $th) {
            // Rollback Transaction
            DB::rollback();
            Log::error('Error activating Notifikasi PUMK: ' . $th->getMessage());
            return redirect()->route('pumk.notifikasi.index')->with('error', 'Something went wrong!');
        };
    }

    public function delete($id)
    {
        $curUser = Auth::user();
        $data = NotificationPUMK::find($id);

        if (empty($data)) return redirect()->route('pumk.notifikasi.index')->with('error', 'Data not found!');

        DB::beginTransaction();

        try {
            $data->delete();

            // Save Log
            $this->saveLog('notification_pumk', $id, "Notifikasi Di Hapus", $curUser->id);

            // Commit Transaction
            DB::commit();

            return redirect()->route("pumk.notifikasi.index")->with('success', 'Data deleted successfully!');
        } catch (\Throwable $th) {
            // Rollback Transaction
            DB::rollback();
            Log::error('Error deleting Notifikasi PUMK: ' . $th->getMessage());
            return redirect()->route('pumk.notifikasi.index')->with('error', 'Something went wrong!');
        };
    }

    public function getHistoryLogs($id)
    {
        $query = HistoryLogModels::where('ids_primary_module', $id)->where("modules", "notification_pumk")->orderBy("created_at", "DESC")->get();

        return [
            'data' => $query
        ];
    }
}
