<?php

namespace App\Domain\PUMK\MasterData\Traits;

use App\Domain\IAM\Models\User;
use App\Domain\PUMK\LogHistory\Models\LogHistory;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;
use OwenIt\Auditing\Models\Audit;

trait LogHistoryTraits
{
    public function saveLog($modules, $ids_primary_module, $actions, $created_by = 0)
    {
        DB::beginTransaction();

        try {
            LogHistory::insert([
                "modules"               => $modules,
                "ids_primary_module"    => $ids_primary_module,
                "actions"               => $actions,
                "created_by"            => $created_by,
                "updated_by"            => $created_by,
                "created_at"            => Carbon::now()->format("Y-m-d H:i:s")
            ]);

            DB::commit();
        } catch (\Throwable $th) {
            DB::rollBack();
            throw $th;
        }
    }

    public function deleteLog($modules, $ids_primary_module)
    {

        DB::beginTransaction();

        try {
            LogHistory::where("ids_primary_module", $ids_primary_module)->where("modules", $modules)->delete();
            DB::commit();
        } catch (\Throwable $th) {
            DB::rollBack();
            throw $th;
        }
    }

    public function auditCustomLog($model_parent_class, $event, $auditable_id = 0)
    {
        if (empty($model_parent_class) || empty($event)) return;

        // Create Logs
        Audit::create([
            'auditable_id' => $auditable_id,
            'auditable_type' => $model_parent_class,
            'event' => $event,
            'url' => request()->fullUrl(),
            'ip_address' => request()->getClientIp(),
            'user_agent' => request()->userAgent(),
            'user_id' => auth()->id(),
            'user_type' => User::class,
        ]);
    }
}
