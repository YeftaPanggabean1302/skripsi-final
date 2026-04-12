<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

class AddRevisiStatusToStatusTjsl extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        if (config('database.default') === 'sqlsrv') {
            DB::statement('SET IDENTITY_INSERT status_tjsl ON');
        }

        DB::table('status_tjsl')->updateOrInsert(
            ['id' => 18],
            [
                'status' => 'Revisi',
                'created_by' => 1,
                'created_at' => now(),
                'updated_at' => now(),
            ]
        );

        if (config('database.default') === 'sqlsrv') {
            DB::statement('SET IDENTITY_INSERT status_tjsl OFF');
        }
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        DB::table('status_tjsl')->where('id', 18)->delete();
    }
}
