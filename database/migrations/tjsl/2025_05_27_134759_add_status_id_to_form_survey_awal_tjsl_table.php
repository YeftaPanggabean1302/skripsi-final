<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AddStatusIdToFormSurveyAwalTjslTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('form_survey_awal_tjsl', function (Blueprint $table) {
            $table->bigInteger('status_id')->after('jumlah_bantuan_diajukan')->default(2);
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
               $table->string('status')->default('draft')->after('jumlah_bantuan_diajukan');
        });
    }
}
