<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AddStatusColumnInBASTTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('bast_pumk', function (Blueprint $table) {
            $table->date("tanggal_bast")->after("nama_file_bast")->default(date("Y-m-d"));
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    // public function down()
    // {
    //     Schema::table('bast_pumk', function (Blueprint $table) {
    //         $table->dropColumn("tanggal_bast");
    //     });
    // }
}
