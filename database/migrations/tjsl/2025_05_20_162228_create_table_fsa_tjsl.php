<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateTableFsaTjsl extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('form_survey_awal_tjsl', function (Blueprint $table) {
            $table->id();
            $table->foreignId("proposal_id")->nullable();
            $table->date("tanggal_fsa")->nullable();
            $table->bigInteger("jumlah_bantuan_diajukan")->default(0);
            $table->string("tahapan")->nullable();
            $table->text("dokument")->nullable();
            $table->integer("butuh_survei")->nullable();
            $table->timestamps();
            $table->softDeletes();
            $table->bigInteger('created_by')->nullable();
            $table->bigInteger('updated_by')->nullable();
            $table->bigInteger('deleted_by')->nullable();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('form_survey_awal_tjsl');
    }
}
