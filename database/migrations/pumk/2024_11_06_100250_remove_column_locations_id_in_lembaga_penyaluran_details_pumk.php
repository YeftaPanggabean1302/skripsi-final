<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class RemoveColumnLocationsIdInLembagaPenyaluranDetailsPumk extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('lembaga_penyaluran_details_pumk', function (Blueprint $table) {
            $table->dropColumn("locations_id");
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('lembaga_penyaluran_details_pumk', function (Blueprint $table) {
            $table->foreignId("locations_id");
        });
    }
}
