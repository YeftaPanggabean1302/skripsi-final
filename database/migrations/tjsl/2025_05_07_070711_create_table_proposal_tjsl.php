<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateTableProposalTjsl extends Migration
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
            $table->string('nomor_proposal')->unique();
            $table->string('tahun');
            $table->bigInteger('status_id');
            $table->bigInteger('status_tanda_tangan_id')->nullable();
            $table->string('judul')->nullable();
            $table->bigInteger('tema_id')->nullable();
            $table->date('tanggal_proposal')->nullable();
            $table->text('deskripsi')->nullable();
            $table->bigInteger('wilayah_id')->nullable();
            $table->bigInteger('users_pic_id')->nullable();
            $table->bigInteger('stakeholder_id')->nullable();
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
