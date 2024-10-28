<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateMitraBinaanTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('mitra_binaan_pumk', function (Blueprint $table) {
            $table->id();
            $table->foreignId("lembaga_penyalur_pumk_id");
            $table->string("nama_lembaga_penyalur", 50);
            $table->string("nama_mitra_binaan", 50);
            $table->string("alamat_mitra_binaan", 50);
            $table->string("nama_pic", 50);
            $table->string("nomor_telepone", 50);
            $table->string("jabatan", 50);
            $table->string("nama_akun_rekening_bank", 50);
            $table->string("nama_bank", 20);
            $table->string("nomor_rekening_bank", 15);
            $table->string("kantor_cabang_bank", 20);
            $table->bigInteger("created_by");
            $table->bigInteger("updated_by");
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('mitra_binaan_pumk');
    }
}
