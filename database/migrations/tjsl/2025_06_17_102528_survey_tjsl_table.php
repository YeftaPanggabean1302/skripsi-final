<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class SurveyTjslTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('survey_tjsl', function (Blueprint $table) {
            $table->id();
            $table->foreignId('fsa_id');
            $table->date('tanggal_survey')->nullable();
            $table->text('lokasi_alamat')->nullable();
            $table->string("longitude")->nullable();
            $table->string("latitude")->nullable();
            $table->text('dokument')->nullable();
            $table->bigInteger('users_pic_id')->nullable();
            $table->timestamps();
            $table->softDeletes();
            $table->string('created_by')->nullable();
            $table->string('updated_by')->nullable();
            $table->string('deleted_by')->nullable();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('survey_tjsl');
    }
}
