<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AddExtraColumnInLembagaPenyalurDanAssessment extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table("lembaga_penyaluran_pumk", function (Blueprint $table) {
            $table->string("npwp", 25)->nullable(true);
            $table->string("nib", 25)->nullable(true);
        });

        Schema::table("assessment_pumk", function (Blueprint $table) {
            $table->foreignId("lembaga_penyaluran_details_pumk_id")->default(0);
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('lembaga_penyaluran_pumk', function (Blueprint $table) {
            $table->dropColumn("npwp");
            $table->dropColumn("nib");
        });

        Schema::table("assessment_pumk", function (Blueprint $table) {
            $table->dropColumn("lembaga_penyaluran_details_pumk_id");
        });
    }
}
