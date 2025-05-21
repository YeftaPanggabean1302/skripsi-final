<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class ListModuleTJSL extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $data = [
            ['table_name' => 'proposal_tjsl', 'name' => 'Proposal'],
            ['table_name' => 'lembaga_penerima_bantuan', 'name' => 'Lembaga Penerima Bantuan'],
            ['table_name' => 'fsa', 'name' => 'Fsa'],
        ];

        foreach ($data as $row) {
            DB::table('modules_tjsl')->updateOrInsert(
                ['table_name' => $row['table_name']],
                $row
            );
        }
    }
}
