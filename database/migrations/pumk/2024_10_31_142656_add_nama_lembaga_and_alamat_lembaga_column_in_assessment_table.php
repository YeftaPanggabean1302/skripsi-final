<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AddNamaLembagaAndAlamatLembagaColumnInAssessmentTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table("assessment_pumk", function (Blueprint $table) {
            $table->string("nama_lembaga")->nullable();
            $table->string("alamat_lembaga")->nullable();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table("assessment_pumk", function (Blueprint $table) {
            $table->dropColumn("nama_lembaga");
            $table->dropColumn("alamat_lembaga");
        });
    }
}
