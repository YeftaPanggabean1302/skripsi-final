<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class TakeoutWaktuPelaksanaanFpkkPumkTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table("fpkk_pumk", function (Blueprint $table) {
            $table->date("waktu_pelaksanaan")->nullable()->change();
        });

        Schema::table("perjanjian_kerjasama_pumk", function (Blueprint $table) {
            $table->string("nomor_pks_pihak_kedua", 25)->nullable();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table("fpkk_pumk", function (Blueprint $table) {
            $table->date("waktu_pelaksanaan")->nullable(false)->change();
        });

        Schema::table("perjanjian_kerjasama_pumk", function (Blueprint $table) {
            $table->dropColumn("nomor_pks_pihak_kedua");
        });
    }
}
