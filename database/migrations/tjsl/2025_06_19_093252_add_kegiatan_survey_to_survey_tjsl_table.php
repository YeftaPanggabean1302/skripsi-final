<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AddKegiatanSurveyToSurveyTjslTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('survey_tjsl', function (Blueprint $table) {
             $table->text('kegiatan_survey')->nullable()->after('dokument')->comment('Kegiatan Survey TJSL');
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
            $table->dropColumn('kegiatan_survey');
        });
    }
}
