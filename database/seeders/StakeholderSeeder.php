<?php

namespace Database\Seeders;

use App\Domain\MasterData\Models\ShermaStakeholder;
use App\Domain\MasterData\Models\Stakeholder;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class StakeholderSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        DB::table('stakeholders')->delete();

        // sync db sherma to stakeholders table
        $shermaStakeholders = ShermaStakeholder::all();
        foreach ($shermaStakeholders->chunk(30) as $items) {
            foreach ($items as $item) {
                Stakeholder::withoutEvents(function () use ($item) {
                    Stakeholder::updateOrCreate([
                        'sherma_stakeholder_id' => $item->id,
                        'proposer' => $item->name,
                        'scr_division' => $item->scr_division,
                        'email1' => $item->email,
                        'phone1' => $item->phone_number,
                        'department' => $item->position,
                        'created_at' => $item->created_at,
                        'updated_at' => $item->updated_at,
                    ], [
                        'created_by' => 1,
                        'updated_by' => 1,
                    ]);
                });
            }
        }
    }
}
