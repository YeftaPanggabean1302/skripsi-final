<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class ListPartai extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $statusId = DB::table('status_tjsl')->where('status', 'Aktif')->value('id');

        $partaiList = [
            ['value' => 'pdip', 'label' => 'PDIP'],
            ['value' => 'golkar', 'label' => 'Golkar'],
            ['value' => 'gerindra', 'label' => 'Gerindra'],
            ['value' => 'nasdem', 'label' => 'Nasdem'],
            ['value' => 'pkb', 'label' => 'PKB'],
            ['value' => 'pks', 'label' => 'PKS'],
            ['value' => 'pan', 'label' => 'PAN'],
            ['value' => 'demokrat', 'label' => 'Demokrat'],
            ['value' => 'ppp', 'label' => 'PPP'],
        ];

        foreach ($partaiList as $partai) {
            DB::table('partai_tjsl')->updateOrInsert(
                ['nama' => $partai['label']],
                [
                    'nama' => $partai['label'],
                    'created_by' => 1,
                    'updated_by' => 1,
                    'status_id' => $statusId,
                    'created_at' => now(),
                    'updated_at' => now()
                ],
            );
        }
    }
}
