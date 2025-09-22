<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateTableCovenantsDetailTjsl extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('covenant_details_tjsl', function (Blueprint $table) {
            $table->id();
            $table->foreignId('covenant_id');
            $table->foreignId('status_id')->default(0);
            $table->string('nama_dokumen')->nullable();
            $table->date("tanggal_jatuh_tempo")->nullable();
            $table->date("tanggal_pemenuhan")->nullable();
            $table->text("alasan")->nullable();
            $table->text("dokumen")->nullable();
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
        Schema::dropIfExists('covenant_details_tjsl');
    }
}
