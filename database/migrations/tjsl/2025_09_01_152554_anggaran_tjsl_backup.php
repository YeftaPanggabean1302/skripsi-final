<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AnggaranTjslBackup extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
         Schema::create('anggaran_tjsl_backup', function (Blueprint $table) {
            $table->id();
            $table->foreignId('anggaran_tjsl_id');
            $table->string('month_year');
            $table->bigInteger('total_alokasi')->nullable();
            $table->bigInteger('total_komitmen')->nullable();
            $table->bigInteger('total_realisasi')->nullable();
            $table->bigInteger('total_sisa_anggaran')->nullable();
            $table->foreignId('status_id');
            $table->timestamps();
            $table->softDeletes();
            $table->string('created_by')->nullable();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('anggaran_tjsl_backup');
    }
}
