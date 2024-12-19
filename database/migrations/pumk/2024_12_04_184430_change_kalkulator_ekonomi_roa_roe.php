<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class ChangeKalkulatorEkonomiRoaRoe extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('kalkulator_ekonomi_pumk', function (Blueprint $table) {
            $table->string("roa", 20)->default("0");
            $table->string("roe", 20)->default("0");
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('kalkulator_ekonomi_pumk', function (Blueprint $table) {
            $table->dropColumn("roa");
            $table->dropColumn("roe");
        });
    }
}
