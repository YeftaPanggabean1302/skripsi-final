<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class surveiUpdateValue extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        DB::table('status_tjsl')->where('status', 'Survey')->update(['status' => 'Survei']);
        DB::table('status_tjsl')->where('status', 'Tidak Survey')->update(['status' => 'Tidak Survei']);
    }
}
