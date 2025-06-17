<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AddStatusIdToSurveyTjslTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('survey_tjsl', function (Blueprint $table) {
            $table->bigInteger('status_id')->after('tanggal_survey')->default(1);
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('survey_tjsl', function (Blueprint $table) {
            $table->string('status')->default('baru')->after('tanggal_survey');
        });
    }
}
