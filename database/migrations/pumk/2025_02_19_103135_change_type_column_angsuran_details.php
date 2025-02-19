<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class ChangeTypeColumnAngsuranDetails extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table("kartu_angsuran_details_pumk", function (Blueprint $table) {
            $table->dropColumn("bunga");
        });

        Schema::table("kartu_angsuran_details_pumk", function (Blueprint $table) {
            $table->bigInteger("bunga");
        });

        Schema::table("jadwal_angsuran_pumk", function (Blueprint $table) {
            $table->dropColumn('bunga');
            $table->dropColumn('pokok');
        });

        Schema::table("jadwal_angsuran_pumk", function (Blueprint $table) {
            $table->bigInteger('bunga')->default(0);
            $table->bigInteger('pokok')->default(0);
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table("kartu_angsuran_details_pumk", function (Blueprint $table) {
            $table->dropColumn("bunga");
        });

        Schema::table("kartu_angsuran_details_pumk", function (Blueprint $table) {
            $table->string("bunga", 20)->nullable();
        });

        Schema::table("jadwal_angsuran_pumk", function (Blueprint $table) {
            $table->dropColumn('bunga');
            $table->dropColumn('pokok');
        });

        Schema::table("jadwal_angsuran_pumk", function (Blueprint $table) {
            $table->string('bunga', 20)->default(0);
            $table->string('pokok', 20)->default(0);
        });
    }
}
