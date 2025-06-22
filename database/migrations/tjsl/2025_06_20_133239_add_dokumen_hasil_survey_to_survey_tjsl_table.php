<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AddDokumenHasilSurveyToSurveyTjslTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('survey_tjsl', function (Blueprint $table) {
            $table->text('dokumen_hasil_survey')->nullable()->after('dokument');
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
            $table->dropColumn('dokumen_hasil_survey');
        });
    }
}
