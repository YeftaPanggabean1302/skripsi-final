<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateTableMasterLembagaPenyalurBantuanTjsl extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('master_lembaga_penyalur_bantuan_tjsl', function (Blueprint $table) {
            $table->id();
            $table->bigInteger('kriteria_id')->nullable();
            $table->string('nama');
            $table->string('email')->nullable();
            $table->string('nib');
            $table->string('npwp');
            $table->text('alamat')->nullable();
            $table->string('longitude')->nullable();
            $table->string('latitude')->nullable();
            $table->string('nama_akun_rekening')->nullable();
            $table->string('nama_bank')->nullable();
            $table->string('no_rekening')->nullable();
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
        Schema::dropIfExists('master_lembaga_penyalur_bantuan_tjsl');
    }
}
