<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class TakeOutLembagaPenyalurPumkIdColumnAssessment extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('assessment_pumk', function (Blueprint $table) {
            $table->dropColumn("lembaga_penyalur_pumk_id");

        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('assessment_pumk', function (Blueprint $table) {
            $table->foreignId('lembaga_penyalur_pumk_id');
        });
    }
}
