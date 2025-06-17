<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class SuratPernyataanTjsl extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('surat_pernyataan_tjsl', function (Blueprint $table) {
            $table->id();
            $table->foreignId('proposal_id');
            $table->date('tanggal_surat')->nullable();
            $table->integer('pks')->nullable();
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
        Schema::dropIfExists('surat_pernyataan_tjsl');
    }
}
