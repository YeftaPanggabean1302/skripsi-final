<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateMemoPayungTjslTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('memo_payung_tjsl', function (Blueprint $table) {
            $table->id();
            $table->string('tahun');
            $table->string('nomor_memo');
            $table->string('perihal_memo', 500)->nullable();
            $table->string('tanggal_memo')->nullable();
            $table->bigInteger('anggaran_program_tjsl')->nullable();
            $table->bigInteger('anggaran_program_bantuan_pumk')->nullable();
            $table->bigInteger('anggaran_program_bantuan_smi_berbagi')->nullable();
            $table->string('dokument')->nullable();
            $table->string('status')->default('draft');
            $table->bigInteger("created_by");
            $table->bigInteger("updated_by");
            $table->timestamps();
            $table->softDeletes();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('memo_payung_tjsl');
    }
}
