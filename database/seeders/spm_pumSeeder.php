<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class spm_pumSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        DB::table('spm_pum_tjsl')->insert([
                'proposal_id'   => 1,
                'status_id'     => 1,
                'users_pic_id'  => 2,
                'created_at'    => Carbon::now(),
                'updated_at'    => Carbon::now(),
                'deleted_at'    => null,
                'created_by'    => 'admin',
                'updated_by'    => 'admin',
                'deleted_by'    => null,
            ]); 
    }
}
