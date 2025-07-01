<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class UpdateFieldNameToSurveyTjslTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('survey_tjsl', function (Blueprint $table) {
            $table->renameColumn('tanggal_survey', 'tanggal_survei');
            $table->renameColumn('lokasi_alamat', 'lokasi_survei');
            $table->renameColumn('dokument', 'dokumen_survei');
            $table->renameColumn('kegiatan_survey', 'kegiatan_survei');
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
            $table->renameColumn('tanggal_survei', 'tanggal_survey');
            $table->renameColumn('lokasi_survei', 'lokasi_alamat');
            $table->renameColumn('dokumen_survei', 'dokument');
            $table->renameColumn('kegiatan_survei', 'kegiatan_survey');
        });
    }
}
