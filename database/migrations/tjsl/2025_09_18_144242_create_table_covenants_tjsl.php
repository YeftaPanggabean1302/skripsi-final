<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateTableCovenantsTjsl extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('covenant_tjsl', function (Blueprint $table) {
            $table->id();
            $table->foreignId('modules_id');
            $table->foreignId('proposal_id');
            $table->foreignId('status_id');
            $table->string('nama_covenant')->nullable();
            $table->string('nama_covenant_lainnya')->nullable();
            $table->string('pasal')->nullable();
            $table->string('periode')->nullable();
            $table->string('jenis_dokument')->nullable();
            $table->date('tanggal_mulai')->nullable();
            $table->date('tanggal_akhir')->nullable();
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
        Schema::dropIfExists('covenant_tjsl');
    }
}
