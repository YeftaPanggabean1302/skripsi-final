<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AddDokumentAndUsersPicIdToAssessmentTjslTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('assessment_tjsl', function (Blueprint $table) {
            $table->bigInteger('users_pic_id')->after('memo_penyaluran_ke')->default(1);
            $table->string('dokument')->after('termin_pencairan')->nullable();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('assessment_tjsl', function (Blueprint $table) {
            //
        });
    }
}
