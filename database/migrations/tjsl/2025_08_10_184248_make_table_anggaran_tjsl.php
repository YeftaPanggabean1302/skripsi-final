<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class MakeTableAnggaranTjsl extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('anggaran_tjsl', function (Blueprint $table) {
            $table->id();
            $table->year('tahun');
            $table->bigInteger('total_alokasi')->nullable();
            $table->bigInteger('total_komitmen')->nullable();
            $table->bigInteger('total_realisasi')->nullable();
            $table->bigInteger('sisa_anggaran')->nullable();
            $table->foreignId('status_id');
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
        Schema::dropIfExists('anggaran_tjsl');
    }
}
