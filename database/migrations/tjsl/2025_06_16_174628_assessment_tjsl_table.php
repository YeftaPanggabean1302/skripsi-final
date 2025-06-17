<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AssessmentTjslTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('assessment_tjsl', function (Blueprint $table) {
            $table->id();
            $table->foreignId('proposal_id');
            $table->date('tanggal_assessment')->nullable();
            $table->foreignId('tema_id')->nullable();
            $table->bigInteger('jumlah_bantuan_disetujui')->default(0);
            $table->integer('termin_pencairan')->default(0);
            $table->text('sdgs')->nullable();
            $table->bigInteger('memo_penyaluran_ke')->default(0);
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
        //
    }
}
