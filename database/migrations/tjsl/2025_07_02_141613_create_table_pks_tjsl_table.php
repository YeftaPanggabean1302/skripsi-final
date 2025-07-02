<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateTablePksTjslTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('perjanjian_kerjasama_tjsl', function (Blueprint $table) {
            $table->id();
            $table->foreignId('surat_pernyataan_id');
            $table->foreignId('status_id');
            $table->string('nomor_pks')->nullable();
            $table->string('nama_pks')->nullable();
            $table->string('nomer_pihak_kedua')->nullable();
            $table->date('tanggal')->nullable();
            $table->text('file_legal_review')->nullable();
            $table->text('file_pks')->nullable();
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
        Schema::dropIfExists('perjanjian_kerjasama_tjsl');
    }
}
