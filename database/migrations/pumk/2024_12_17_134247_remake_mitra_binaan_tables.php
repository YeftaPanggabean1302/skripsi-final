<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class RemakeMitraBinaanTables extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::dropIfExists("mitra_binaan_pumk");
        Schema::dropIfExists("mitra_binaan_details_pumk");

        Schema::create("mitra_binaan_pumk", function(Blueprint $table) {
            $table->id();
            $table->foreignId("id_lembaga_penyalur_details");
            $table->string("status", 20);
            $table->bigInteger("created_by");
            $table->bigInteger("updated_by")->nullable(true);
            $table->timestamps();
            $table->softDeletes();
        });

        Schema::create("mitra_binaan_details_pumk", function(Blueprint $table) {
            $table->id();
            $table->foreignId("id_sektor_penyaluran")->default(0);
            $table->foreignId("id_mitra_binaan");
            $table->string("nama_mitra_binaan", 150)->nullable();
            $table->string("nik", 150)->nullable();
            $table->string("alamat_mitra_binaan", 150)->nullable();
            $table->string("nomor_telepon", 150)->nullable();
            $table->string("jenis_usaha", 150)->nullable();
            $table->bigInteger("jumlah_pembiayaan")->default(0);
            $table->bigInteger("created_by");
            $table->bigInteger("updated_by")->nullable(true);
            $table->timestamps();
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
        Schema::dropIfExists("mitra_binaan_pumk");
        Schema::dropIfExists("mitra_binaan_details_pumk");

        Schema::create("mitra_binaan_pumk", function(Blueprint $table) {
            $table->id();
            $table->foreignId("id_lembaga_penyalur_details");
            $table->string("status", 20);
            $table->bigInteger("created_by");
            $table->bigInteger("updated_by")->nullable(true);
            $table->timestamps();
            $table->softDeletes();
        });

        Schema::create("mitra_binaan_details_pumk", function(Blueprint $table) {
            $table->id();
            $table->foreignId("id_sektor_penyaluran")->default(0);
            $table->foreignId("id_mitra_binaan");
            $table->string("nama_mitra_binaan", 150)->nullable();
            $table->string("nik", 150)->nullable();
            $table->string("alamat_mitra_binaan", 150)->nullable();
            $table->string("nomor_telepon", 150)->nullable();
            $table->string("jenis_usaha", 150)->nullable();
            $table->bigInteger("jumlah_pembiayaan")->default(0);
            $table->bigInteger("created_by");
            $table->bigInteger("updated_by")->nullable(true);
            $table->timestamps();
            $table->softDeletes();
        });
    }
}
