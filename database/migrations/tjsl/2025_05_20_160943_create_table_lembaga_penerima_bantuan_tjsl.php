<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateTableLembagaPenerimaBantuanTjsl extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create("lembaga_penerima_bantuan_tjsl", function (Blueprint $table) {
            $table->id();
            $table->foreignId("kriteria_id")->nullable();
            $table->foreignId("wilayah_id")->nullable();
            $table->foreignId("status_id")->nullable();
            $table->string("nama")->nullable();
            $table->string("nama_pic")->nullable();
            $table->string("nomor_kontak_pic")->nullable();
            $table->string("email")->nullable();
            $table->string("npwp")->nullable();
            $table->string("nib")->nullable();
            $table->string("alamat")->nullable();
            $table->string("longitude")->nullable();
            $table->string("latitude")->nullable();
            $table->string("provinsi")->nullable();
            $table->string("kabupaten_kota")->nullable();
            $table->string("nama_akun_rekening")->nullable();
            $table->string("nomor_rekening")->nullable();
            $table->string("nama_bank")->nullable();
            $table->string("dokument")->nullable();
            $table->string("locations_id")->nullable();
            $table->string("deskripsi")->nullable();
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
        Schema::dropIfExists("lembaga_penerima_bantuan_tjsl");
    }
}
