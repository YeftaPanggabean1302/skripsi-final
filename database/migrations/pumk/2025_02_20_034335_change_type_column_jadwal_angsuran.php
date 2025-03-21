<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class ChangeTypeColumnJadwalAngsuran extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table("jadwal_angsuran_pumk", function (Blueprint $table) {
            $table->dropColumn('bulan');
        });

        Schema::table("jadwal_angsuran_pumk", function (Blueprint $table) {
            $table->string('bulan', 25)->nullable();
        });

        Schema::table("kartu_angsuran_details_pumk", function (Blueprint $table) {
            $table->dropColumn('bulan');
        });

        Schema::table("kartu_angsuran_details_pumk", function (Blueprint $table) {
            $table->string('bulan', 25)->nullable();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table("jadwal_angsuran_pumk", function (Blueprint $table) {
            $table->dropColumn('bulan');
        });

        Schema::table("jadwal_angsuran_pumk", function (Blueprint $table) {
            $table->bigInteger('bulan')->nullable();
        });

        Schema::table("kartu_angsuran_details_pumk", function (Blueprint $table) {
            $table->dropColumn('bulan');
        });

        Schema::table("kartu_angsuran_details_pumk", function (Blueprint $table) {
            $table->bigInteger('bulan')->nullable();
        });
    }
}
