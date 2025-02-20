<?php

namespace App\Domain\PUMK\Reminder\Traits;

use App\Domain\PUMK\Reminder\ReminderModel;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;

trait ApprovalCovenantTraits
{
    public function setReminderApprovalCovenant($covenantDetailId, $message, $toRole = null){
        try{
            DB::beginTransaction();

            ReminderModel::create(
                ["ids_primary_module" => $covenantDetailId, "module" => "covenant", "messages" => $message, "to_role" => $toRole]
            );

            DB::commit();
        } catch (\Throwable $th) {

            DB::rollBack();

            Log::error('Error create new covenant approval reminder data : ' . $th->getMessage());
        }
    }
}
