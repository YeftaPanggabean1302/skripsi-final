<?php

namespace App\Domain\PUMK\Reminder\Traits;

use App\Domain\PUMK\MasterData\Models\Assessment;
use App\Domain\PUMK\MasterData\Models\FpkkModels;
use App\Domain\PUMK\MasterData\Models\MemoProposal;
use App\Domain\PUMK\MasterData\Models\PKSModels;
use App\Domain\PUMK\MasterData\Models\SpmPumModels;
use App\Domain\PUMK\MasterData\Models\VerifikasiModels;
use App\Domain\PUMK\Notification\Models\Notification;
use App\Domain\PUMK\Reminder\ReminderModel;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;

trait CheckPermission
{
    public function getReminderDraftDokumentPenyalur()
    {
        // Now date
        $dateMinusFiveDays = Carbon::now()->subDays(5)->format("Y-m-d");

        // Check Assessment
        $assessment_remind = Assessment::where("status", "draft")->join("users", "users.id", "=", "assessment_pumk.created_by")->where("assessment_pumk.created_at", "<=", $dateMinusFiveDays)->get(['assessment_pumk.*', 'users.name']);

        // Check Memo Penyalur
        $memo_penyalur_remind = MemoProposal::where("status", "draft")->join("users", "users.id", "=", "memo_penyaluran_pumk.created_by")->where("memo_penyaluran_pumk.created_at", "<=", $dateMinusFiveDays)->get(['memo_penyaluran_pumk.*', 'users.name']);

        // Check PKS
        $perjanjian_kerjasama_remind = PKSModels::where("status", "draft")->join("users", "users.id", "=", "perjanjian_kerjasama_pumk.created_by")->where("perjanjian_kerjasama_pumk.created_at", "<=", $dateMinusFiveDays)->get(['perjanjian_kerjasama_pumk.*', 'users.name']);

        // Check verifikasi
        $verifikasi_remind = VerifikasiModels::where("status", "draft")->join("users", "users.id", "=", "verifikasi_pumk.created_by")->where("verifikasi_pumk.created_at", "<=", $dateMinusFiveDays)->get(['verifikasi_pumk.*', 'users.name']);

        // Check fpkk
        $fpkk_remind = FpkkModels::where("status", "draft")->join("users", "users.id", "=", "fpkk_pumk.created_by")->where("fpkk_pumk.created_at", "<=", $dateMinusFiveDays)->get(['fpkk_pumk.*', 'users.name']);

        // Check SPM/PUM
        $spmpum_remind = SpmPumModels::where("spm_pum_pumk.status", "draft")
            ->join("users", "users.id", "=", "spm_pum_pumk.created_by")
            ->join("assessment_pumk", "assessment_pumk.id", "=", "spm_pum_pumk.assessment_pumk_id")
            ->where("spm_pum_pumk.created_at", "<=", $dateMinusFiveDays)->get(['spm_pum_pumk.*', 'users.name', 'assessment_pumk.nama_file_assessment']);

        // insert all to reminder table
        $all_reminder = [
            "assessment_pumk"            => $assessment_remind->toArray(),
            "memo_penyalur_pumk"         => $memo_penyalur_remind->toArray(),
            "perjanjian_kerjasama_pumk"  => $perjanjian_kerjasama_remind->toArray(),
            "verifikasi_pumk"            => $verifikasi_remind->toArray(),
            "fpkk_pumk"                  => $fpkk_remind->toArray(),
            "spm_pum_pumk"               => $spmpum_remind->toArray(),
        ];

        // Create Reminder
        DB::beginTransaction();

        try {

            foreach ($all_reminder as $keyModules => $valueModules) :

                foreach ($valueModules as $keyData => $valueData) :

                    // Strip Modules name
                    $modules = str_replace("_", " ", str_replace("_pumk", "", $keyModules));
                    $modules_name = ucfirst($modules);

                    // Saprate base on modules!
                    if ($keyModules == "assessment_pumk"):
                        ReminderModel::create(
                            ["ids_primary_module" => $valueData["id"], "module" => $keyModules, "messages" => "<strong>" . $valueData['name'] . "</strong>, " . $modules_name . " : <strong>" . $valueData["nama_file_assessment"] . "</strong> masih berstatus <strong>Draft</strong>"]
                        );
                    endif;

                    if ($keyModules == "memo_penyalur_pumk"):
                        ReminderModel::create(
                            ["ids_primary_module" => $valueData["id"], "module" => $keyModules, "messages" => "<strong>" . $valueData['name'] . "</strong>, " . $modules_name . " : <strong>" . $valueData["nama_file_memo"] . "</strong> masih berstatus <strong>Draft</strong>"]
                        );
                    endif;

                    if ($keyModules == "perjanjian_kerjasama_pumk"):
                        ReminderModel::create(
                            ["ids_primary_module" => $valueData["id"], "module" => $keyModules, "messages" => "<strong>" . $valueData['name'] . "</strong>, " . $modules_name . " : <strong>" . $valueData["nama_file_pks"] . "</strong> masih berstatus <strong>Draft</strong>"]
                        );
                    endif;

                    if ($keyModules == "verifikasi_pumk"):
                        ReminderModel::create(
                            ["ids_primary_module" => $valueData["id"], "module" => $keyModules, "messages" => "<strong>" .  $valueData['name'] . "</strong>, " . $modules_name . " : <strong>" . $valueData["nama_file_verifikasi"] . "</strong> masih berstatus <strong>Draft</strong>"]
                        );
                    endif;

                    if ($keyModules == "fpkk_pumk"):
                        ReminderModel::create(
                            ["ids_primary_module" => $valueData["id"], "module" => $keyModules, "messages" => "<strong>" . $valueData['name'] . "</strong>, " . $modules_name . " : <strong>" . $valueData["nama_file_fpkk"] . "</strong> masih berstatus <strong>Draft</strong>"]
                        );
                    endif;

                    if ($keyModules == "spm_pum_pumk"):
                        ReminderModel::create(
                            ["ids_primary_module" => $valueData["id"], "module" => $keyModules, "messages" => "<strong>" . $valueData['name'] . "</strong>, " . $modules_name . " : <strong>" . $valueData["nama_file_assessment"] . "</strong> masih berstatus <strong>Draft</strong>"]
                        );
                    endif;


                endforeach;


            endforeach;

            DB::commit();
        } catch (\Throwable $th) {

            DB::rollBack();

            Log::error('Error create new reminder data : ' . $th->getMessage());
        }
    }

    public function sendReminderDraftDokumenPenyalur(Notification $notification)
    {
        $due = json_decode($notification->due, true);
        // Now date
        $dateMinusFiveDays = Carbon::now()->subDays($due[0])->format("Y-m-d");

        $notification_to_send = [];

        if($notification->modul == "assessment"){
            // Check Assessment
            $notification_to_send = Assessment::where("status", "draft")
                ->join("users", "users.id", "=", "assessment_pumk.created_by")
                ->whereDate("assessment_pumk.created_at", "<=", $dateMinusFiveDays)
                ->get(['assessment_pumk.*', 'users.name']);
        }else if($notification->modul == "memo_penyaluran"){
            // Check Memo Penyalur
            $notification_to_send = MemoProposal::where("status", "draft")
                ->join("users", "users.id", "=", "memo_penyaluran_pumk.created_by")
                ->whereDate("memo_penyaluran_pumk.created_at", "<=", $dateMinusFiveDays)
                ->get(['memo_penyaluran_pumk.*', 'users.name']);
        }else if($notification->modul == "pks"){
            // Check PKS
            $notification_to_send = PKSModels::where("status", "draft")
                ->join("users", "users.id", "=", "perjanjian_kerjasama_pumk.created_by")
                ->whereDate("perjanjian_kerjasama_pumk.created_at", "<=", $dateMinusFiveDays)
                ->get(['perjanjian_kerjasama_pumk.*', 'users.name']);
        }else if($notification->modul == "verifikasi"){
            // Check verifikasi
            $notification_to_send = VerifikasiModels::where("status", "draft")
                ->join("users", "users.id", "=", "verifikasi_pumk.created_by")
                ->whereDate("verifikasi_pumk.created_at", "<=", $dateMinusFiveDays)
                ->get(['verifikasi_pumk.*', 'users.name']);
        }else if($notification->modul == "fpkk"){
            // Check fpkk
            $notification_to_send = FpkkModels::where("status", "draft")
                ->join("users", "users.id", "=", "fpkk_pumk.created_by")
                ->whereDate("fpkk_pumk.created_at", "<=", $dateMinusFiveDays)
                ->get(['fpkk_pumk.*', 'users.name']);
        }else if($notification->modul == "spm_pum"){
            // Check SPM/PUM
            $notification_to_send = SpmPumModels::where("spm_pum_pumk.status", "draft")
                ->join("users", "users.id", "=", "spm_pum_pumk.created_by")
                ->join("assessment_pumk", "assessment_pumk.id", "=", "spm_pum_pumk.assessment_pumk_id")
                ->whereDate("spm_pum_pumk.created_at", "<=", $dateMinusFiveDays)->get(['spm_pum_pumk.*', 'users.name', 'assessment_pumk.nama_file_assessment']);
        }

        // Create Reminder
        DB::beginTransaction();

        try {

            foreach ($notification_to_send as $keyData => $valueData) :

                // Saprate base on modules!
                if($notification->media === "email"){
                    $notification->sendEmail($valueData);
                } else{
                    ReminderModel::create(
                        ["ids_primary_module" => $valueData["id"], "module" => $notification->modul."_pumk", "messages" => $notification->message]
                    );
                }

            endforeach;

            DB::commit();
        } catch (\Throwable $th) {

            DB::rollBack();

            Log::error('Error create new reminder data : ' . $th->getMessage());
        }
    }

    public function getReminderStuckAssessment()
    {

        // Declare Variable
        $dataToRemind = [];
        $returnMemo = [];

        // Get a list Assessment with status 'selesai'
        $listAssessment = Assessment::where("status", "selesai")->get(['id', 'created_at', 'updated_at'])->toArray();
        $listIdAssessment = array_column($listAssessment, 'id');

        // Check On Memo Penyaluran
        $onMemoPenyalur = MemoProposal::whereIn("assessment_pumk_id", $listIdAssessment)->get(['id', 'status', 'assessment_pumk_id', 'nama_file_memo', 'updated_at'])->toArray();
        $listIdMemo = array_column($onMemoPenyalur, 'assessment_pumk_id');

        $compareMemoWithAssessment = array_diff($listIdAssessment, $listIdMemo);

        if (!empty($compareMemoWithAssessment)):
            $dataToRemind = array_merge($dataToRemind, $this->checkReminderDate($compareMemoWithAssessment, $listAssessment, true, "Assessment"));
        endif;

        // Check On PKS base on assessment_pumk_id Memo Penyaluran
        $onPerjanjianKerjaSama = PKSModels::whereIn("assessment_pumk_id", $listIdMemo)->get(['id', 'status', 'assessment_pumk_id', 'nama_file_pks', 'updated_at'])->toArray();
        $listIdPks = array_column($onPerjanjianKerjaSama, 'assessment_pumk_id');

        $compareMemoWithMemoPenyalur = array_diff($listIdMemo, $listIdPks);

        if (!empty($compareMemoWithMemoPenyalur)):
            $dataToRemind = array_merge($dataToRemind, $this->checkReminderDate($compareMemoWithMemoPenyalur, $onMemoPenyalur, false, "Memo Penyaluran"));
        endif;

        // Check On Verifikasi
        $onVerifikasi = VerifikasiModels::whereIn("assessment_pumk_id", $listIdPks)->get(['id', 'status', 'assessment_pumk_id', 'nama_file_verifikasi', 'updated_at'])->toArray();
        $listIdVerifikasi = array_column($onVerifikasi, 'assessment_pumk_id');

        $compareMemoWithPerjanjianKerjaSama = array_diff($listIdPks, $listIdVerifikasi);

        if (!empty($compareMemoWithPerjanjianKerjaSama)):
            $dataToRemind = array_merge($dataToRemind, $this->checkReminderDate($compareMemoWithPerjanjianKerjaSama, $onPerjanjianKerjaSama, false, "Perjanjian Kerja Sama (PKS)"));
        endif;

        // Check on FPKK
        $onFpkk = FpkkModels::whereIn("assessment_pumk_id", $listIdVerifikasi)->get(['id', 'status', 'assessment_pumk_id', 'nama_file_fpkk', 'updated_at'])->toArray();
        $listIdFpkk = array_column($onFpkk, "assessment_pumk_id");

        $compareMemoWithFpkk = array_diff($listIdVerifikasi, $listIdFpkk);

        if (!empty($compareMemoWithFpkk)):
            $dataToRemind = array_merge($dataToRemind, $this->checkReminderDate($compareMemoWithFpkk, $onVerifikasi, false, "Verifikasi"));
        endif;

        // Check on SPM/PUM
        $onSpmPUm = SpmPumModels::whereIn("assessment_pumk_id", $listIdFpkk)->get(['id', 'status', 'assessment_pumk_id', 'updated_at'])->toArray();
        $listIdSpmPum = array_column($onSpmPUm, "assessment_pumk_id");

        $compareMemoWithSpmPum = array_diff($listIdFpkk, $listIdSpmPum);

        if (!empty($compareMemoWithSpmPum)):
            $dataToRemind = array_merge($dataToRemind, $this->checkReminderDate($compareMemoWithSpmPum, $onSpmPUm, false, "FPKK"));
        endif;


        // Create Reminder
        DB::beginTransaction();

        try {

            foreach ($dataToRemind as $keyModules => $valueModules) :

                ReminderModel::create($valueModules);

            endforeach;

            DB::commit();
        } catch (\Throwable $th) {

            DB::rollBack();

            Log::error('Error create new reminder data : ' . $th->getMessage());
        }

    }

    public function sendReminderStuckAssessment($notification)
    {
        // Declare Variable
        $dataToRemind = [];
        $returnMemo = [];

        // Get a list Assessment with status 'selesai'
        $listAssessment = Assessment::where("status", "selesai")->get(['id', 'created_at', 'updated_at'])->toArray();
        $listIdAssessment = array_column($listAssessment, 'id');

        // Check On Memo Penyaluran
        $onMemoPenyalur = MemoProposal::whereIn("assessment_pumk_id", $listIdAssessment)->get(['id', 'status', 'assessment_pumk_id', 'nama_file_memo', 'updated_at'])->toArray();
        $listIdMemo = array_column($onMemoPenyalur, 'assessment_pumk_id');

        $compareMemoWithAssessment = array_diff($listIdAssessment, $listIdMemo);

        if (!empty($compareMemoWithAssessment)):
            $dataToRemind = array_merge($dataToRemind, $this->checkReminderDate($compareMemoWithAssessment, $listAssessment, true, "Assessment", $notification));
        endif;

        // Check On PKS base on assessment_pumk_id Memo Penyaluran
        $onPerjanjianKerjaSama = PKSModels::whereIn("assessment_pumk_id", $listIdMemo)->get(['id', 'status', 'assessment_pumk_id', 'nama_file_pks', 'updated_at'])->toArray();
        $listIdPks = array_column($onPerjanjianKerjaSama, 'assessment_pumk_id');

        $compareMemoWithMemoPenyalur = array_diff($listIdMemo, $listIdPks);

        if (!empty($compareMemoWithMemoPenyalur)):
            $dataToRemind = array_merge($dataToRemind, $this->checkReminderDate($compareMemoWithMemoPenyalur, $onMemoPenyalur, false, "Memo Penyaluran", $notification));
        endif;

        // Check On Verifikasi
        $onVerifikasi = VerifikasiModels::whereIn("assessment_pumk_id", $listIdPks)->get(['id', 'status', 'assessment_pumk_id', 'nama_file_verifikasi', 'updated_at'])->toArray();
        $listIdVerifikasi = array_column($onVerifikasi, 'assessment_pumk_id');

        $compareMemoWithPerjanjianKerjaSama = array_diff($listIdPks, $listIdVerifikasi);

        if (!empty($compareMemoWithPerjanjianKerjaSama)):
            $dataToRemind = array_merge($dataToRemind, $this->checkReminderDate($compareMemoWithPerjanjianKerjaSama, $onPerjanjianKerjaSama, false, "Perjanjian Kerja Sama (PKS)", $notification));
        endif;

        // Check on FPKK
        $onFpkk = FpkkModels::whereIn("assessment_pumk_id", $listIdVerifikasi)->get(['id', 'status', 'assessment_pumk_id', 'nama_file_fpkk', 'updated_at'])->toArray();
        $listIdFpkk = array_column($onFpkk, "assessment_pumk_id");

        $compareMemoWithFpkk = array_diff($listIdVerifikasi, $listIdFpkk);

        if (!empty($compareMemoWithFpkk)):
            $dataToRemind = array_merge($dataToRemind, $this->checkReminderDate($compareMemoWithFpkk, $onVerifikasi, false, "Verifikasi", $notification));
        endif;

        // Check on SPM/PUM
        $onSpmPUm = SpmPumModels::whereIn("assessment_pumk_id", $listIdFpkk)->get(['id', 'status', 'assessment_pumk_id', 'updated_at'])->toArray();
        $listIdSpmPum = array_column($onSpmPUm, "assessment_pumk_id");

        $compareMemoWithSpmPum = array_diff($listIdFpkk, $listIdSpmPum);

        if (!empty($compareMemoWithSpmPum)):
            $dataToRemind = array_merge($dataToRemind, $this->checkReminderDate($compareMemoWithSpmPum, $onSpmPUm, false, "FPKK", $notification));
        endif;

        // Create Reminder
        DB::beginTransaction();

        try {
            foreach ($dataToRemind as $keyModules => $valueModules) :
                // Handle different media types
                if($notification->media == "email"){
                    $notification->sendEmail($valueModules);
                } else{
                    ReminderModel::create([
                        "ids_primary_module" => $valueModules["ids_primary_module"],
                        "module" => $valueModules["module"],
                        "messages" => $valueModules["messages"]
                    ]);
                }
            endforeach;

            DB::commit();
        } catch (\Throwable $th) {
            DB::rollBack();
            Log::error('Error create new reminder data : ' . $th->getMessage());
        }
    }

    public function checkReminderDate($diff, $parents, $directAssessment = false, $modules = "", Notification $notification = null)
    {
        // Declare return variable
        $reminderToReturn   = [];
        $nowDate            = Carbon::now();
        $parentsId          = ($directAssessment) ? array_column($parents, 'id') : array_column($parents, 'assessment_pumk_id');

        foreach ($diff as $keyDiff => $valueDiff) :

            // search data diff on parents variable
            $search = array_search($valueDiff, $parentsId);

            if ($search === FALSE) continue;

            $details = $parents[$search];

            // Check if updated_at is more than 4 days
            $updatedDate = date("Y-m-d", strtotime($details["updated_at"]));

            $due = json_decode($notification->due, true);

            if ($nowDate->diffInDays($updatedDate) >= $due[0]):
                // ID Assessment
                $idAssessment = ($directAssessment) ? $details["id"] : $details["assessment_pumk_id"];

                // Get Assessment Details
                $detailsAssessment = Assessment::where("assessment_pumk.id", $idAssessment)
                    ->join("users", "users.id", "=", "assessment_pumk.created_by")
                    ->first(["assessment_pumk.*", "users.name"]);

                $reminderToReturn[] = [
                    "ids_primary_module" => $idAssessment,
                    "module" => "assessment_pumk",
                    "messages" => "<strong>" . $detailsAssessment['name'] . "</strong>, Assessment File : <strong>" . $detailsAssessment["nama_file_assessment"] . "</strong> masih berada di <strong>" . $modules . "</strong> lebih dari 5 hari, segera lanjutkan ke tahap berikutnya!"
                ];

            endif;

        endforeach;

        return $reminderToReturn;
    }
}
