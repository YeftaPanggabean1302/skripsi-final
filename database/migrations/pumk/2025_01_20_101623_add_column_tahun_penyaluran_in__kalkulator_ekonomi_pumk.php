<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AddColumnTahunPenyaluranInKalkulatorEkonomiPumk extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table("kalkulator_ekonomi_pumk", function (Blueprint $table) {
            $table->string("tahun_penyaluran", 15)->default(0)->nullable(false);
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table("kalkulator_ekonomi_pumk", function (Blueprint $table) {
            $table->dropColumn("tahun_penyaluran");
        });
    }
}
