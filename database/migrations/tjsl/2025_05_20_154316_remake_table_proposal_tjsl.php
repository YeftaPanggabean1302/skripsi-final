<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class RemakeTableProposalTjsl extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('proposal_tjsl', function (Blueprint $table) {
            $table->id();
            $table->foreignId('lembaga_penerima_bantuan_id')->nullable();
            $table->string('no_proposal');
            $table->string("tahun");
            $table->foreignId('status_proposal_id')->nullable();
            $table->foreignId('status_tanda_tangan_id')->nullable();
            $table->string('judul')->nullable();
            $table->date('tanggal_proposal')->nullable();
            $table->string('deskripsi')->nullable();
            $table->foreignId('wilayah_id')->nullable();
            $table->foreignId('users_pic_id')->nullable();
            $table->foreignId('stakeholder_id')->nullable();
            $table->string('dokument')->nullable();
            $table->bigInteger('jumlah_bantuan')->default(0);
            $table->string('jumlah_penerima_bantuan')->nullable();
            $table->string('program_kegiatan')->nullable();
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
        Schema::dropIfExists('proposal_tjsl');
    }
}
