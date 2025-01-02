<?php

namespace App\Domain\PUMK\Reminder\Traits;

use App\Domain\PUMK\MasterData\Models\Assessment;
use App\Domain\PUMK\MasterData\Models\FpkkModels;
use App\Domain\PUMK\MasterData\Models\MemoProposal;
use App\Domain\PUMK\MasterData\Models\PKSModels;
use App\Domain\PUMK\MasterData\Models\SpmPumModels;
use App\Domain\PUMK\MasterData\Models\VerifikasiModels;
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

    public function getReminderStuckAssessment() {

    }
}
