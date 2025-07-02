<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateTableMemoPenyaluranTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('memo_penyaluran_tjsl', function (Blueprint $table) {
            $table->id();
            $table->foreignId('memo_payung_id');
            $table->foreignId('status_id');
            $table->bigInteger('penyaluran_ke')->nullable();
            $table->string('nomor_penyaluran')->nullable();
            $table->text('perihal')->nullable();
            $table->date('tanggal')->nullable();
            $table->text('dokument')->nullable();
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
        Schema::dropIfExists('memo_penyaluran_tjsl');
    }
}
