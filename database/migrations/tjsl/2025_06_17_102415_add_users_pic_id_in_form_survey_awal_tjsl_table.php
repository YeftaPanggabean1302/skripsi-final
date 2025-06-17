<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AddUsersPicIdInFormSurveyAwalTjslTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('form_survey_awal_tjsl', function (Blueprint $table) {
            $table->bigInteger('users_pic_id')->nullable()->after('dokument');
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('form_survey_awal_tjsl', function (Blueprint $table) {
            $table->dropColumn('users_pic_id');
        });
    }
}
