<?php

namespace Database\Seeders;

use App\Domain\IAM\Models\Role;
use App\Domain\PUMK\MasterData\Models\Approver;
use App\Domain\PUMK\MasterData\Models\Module;
use App\Domain\PUMK\MasterData\Models\RequestStatus;
use App\Domain\PUMK\MasterData\Models\Rule;
use Illuminate\Database\Seeder;

class RulesPumkSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $covenantModule = Module::where('name', 'covenant')->first();

        $rule = Rule::create([
            'module_pumk_id' => $covenantModule->id,
            'rule_type_id' => null,
            'requester_role_id' => null,
            'value_min' => null,
            'value_max' => null,
            'created_by' => 1,
            'updated_by' => 1,
        ]);

        $requestStatusWaiting = RequestStatus::where('name', 'Menunggu Persetujuan')->first();
        $requestStatusCompleted = RequestStatus::where('name', 'Terpenuhi')->first();
        $roleTeamLeader = Role::where('key', 'team-leader-dh')->first();

        Approver::create([
            'rule_pumk_id' => $rule->id,
            'order' => 1,
            'role_id' => $roleTeamLeader->id,
            'request_status_pumk_id' => $requestStatusWaiting->id,
            'next_request_status_pumk_id' => $requestStatusCompleted->id,
            'created_by' => 1,
            'updated_by' => 1,
        ]);
    }
}
