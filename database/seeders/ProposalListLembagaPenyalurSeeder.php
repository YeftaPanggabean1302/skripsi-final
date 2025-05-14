<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class ProposalListLembagaPenyalurSeeder extends Seeder
{
    public function run(): void
    {
        DB::table('proposal_list_lembaga_penyalur_bantuan')->insert([
            'proposal_id' => 101,
            'nama' => 'Andi Wijaya',
            'nib' => '1234567890123',
            'npwp' => '01.234.567.8-901.000',
            'email' => 'andi@pengusul.org',
            'master_lembaga_penyalur_bantuan_id' => 1, 
        ]);
    }
}