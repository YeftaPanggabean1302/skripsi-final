<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AnggaranDetailTjslBackup extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('anggaran_detail_tjsl_backup', function (Blueprint $table) {
            $table->id();
            $table->foreignId('anggaran_tjsl_backup_id');
            $table->foreignId('anggaran_tjsl_id');
            $table->foreignId('tema_id');
            $table->bigInteger('alokasi')->nullable();
            $table->decimal('alokasi_persen', 5, 2)->nullable();
            $table->bigInteger('komitmen')->nullable();
            $table->decimal('komitmen_persen', 5, 2)->nullable();
            $table->bigInteger('realisasi')->nullable();
            $table->decimal('realisasi_persen', 5, 2)->nullable();
            $table->bigInteger('sisa_anggaran_komitmen')->nullable();
            $table->decimal('sisa_anggaran_komitmen_persen', 5, 2)->nullable();
            $table->bigInteger('sisa_anggaran_realisasi')->nullable();
            $table->decimal('sisa_anggaran_realisasi_persen', 5, 2)->nullable();
            $table->bigInteger('sisa_anggaran_alokasi')->nullable();
            $table->timestamps();
            $table->softDeletes();
            $table->string('created_by')->nullable();
            $table->string('updated_by')->nullable();
            $table->string('deleted_by')->nullable();
            $table->text('keterangan')->nullable();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('anggaran_detail_tjsl_backup');
    }
}
