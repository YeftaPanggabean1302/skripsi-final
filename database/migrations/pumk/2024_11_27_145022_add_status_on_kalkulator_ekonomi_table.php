<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AddStatusOnKalkulatorEkonomiTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table("kalkulator_ekonomi_pumk", function (Blueprint $table) {
            $table->string("status", 10)->default("draft");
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
            $table->dropColumn("status");
        });
    }
}
