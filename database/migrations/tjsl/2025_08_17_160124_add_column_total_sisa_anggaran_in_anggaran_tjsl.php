<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AddColumnTotalSisaAnggaranInAnggaranTjsl extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('anggaran_tjsl', function (Blueprint $table) {
            $table->bigInteger('total_sisa_anggaran')->default(0);
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('anggaran_tjsl', function (Blueprint $table) {
            $table->dropColumn('total_sisa_anggaran');
        });
    }
}
