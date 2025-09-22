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
            ['table_name' => 'lembaga_penerima_bantuan_tjsl', 'name' => 'Lembaga Penerima Bantuan'],
            ['table_name' => 'form_survey_awal_tjsl', 'name' => 'Fsa'],
            ['table_name' => 'fpkk_tjsl', 'name' => 'Fpkk'],
            ['table_name' => 'assessment_tjsl', 'name' => 'Assessment'],
            ['table_name' => 'surat_pernyataan_tjsl', 'name' => 'Surat Pernyataan'],
            ['table_name' => 'survey_tjsl', 'name' => 'Survey'],
            ['table_name' => 'perjanjian_kerjasama_tjsl', 'name' => 'PKS'],
            ['table_name' => 'spm_pum_tjsl', 'name' => 'SPM PUM'],
            ['table_name' => 'covenant_tjsl', 'name' => 'Covenant']
        ];

        foreach ($data as $row) {
            DB::table('modules_tjsl')->updateOrInsert(
                ['table_name' => $row['table_name']],
                $row
            );
        }
    }
}
