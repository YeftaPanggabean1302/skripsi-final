<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateCovenantDetailsPumkTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('covenant_details_pumk', function (Blueprint $table) {
            $table->id();
            $table->foreignId('covenant_pumk_id');
            $table->string('nama_dokumen');
            $table->date('tanggal_jatuh_tempo');
            $table->date('tanggal_pemenuhan');
            $table->foreignId('request_status_pumk_id');
            $table->timestamps();
            $table->bigInteger('created_by');
            $table->bigInteger('updated_by');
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
        Schema::dropIfExists('covenant_details_pumk');
    }
}
