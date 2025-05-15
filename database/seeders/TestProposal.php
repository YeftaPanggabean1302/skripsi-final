<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Faker\Factory as Faker;

class TestProposal extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
         DB::table('proposal_list_lembaga_penyalur_bantuan_tjsl')->truncate();
    
    
           DB::table('proposal_list_lembaga_penyalur_bantuan_tjsl')->insert([
    [
        'proposal_id' => 1, 
        'nama' => 'Yefta',
        'nib' => '123',
        'npwp' => '321',
        'email' => '123@example.com',
        'master_lembaga_penyalur_bantuan_id' => 1, 
    ],
    [
        'proposal_id' => 2, 
        'nama' => 'Timothy',
        'nib' => '777',
        'npwp' => '891',
        'email' => '123@example.com',
        'master_lembaga_penyalur_bantuan_id' => 2, 
    ],
    [
        'proposal_id' => 3, 
        'nama' => 'Joshua',
        'nib' => '666',
        'npwp' => '564',
        'email' => '123@example.com',
        'master_lembaga_penyalur_bantuan_id' => 3, 
    ],
]);
        
    }
}
