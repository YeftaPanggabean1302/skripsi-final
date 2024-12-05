<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateLembagaPenyaluranTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('lembaga_penyaluran_pumk', function (Blueprint $table) {
            $table->id();
            $table->string("nama_lembaga_penyalur", 25);
            $table->string("alamat_lembaga_penyalur", 25);
            $table->string("nama_pic", 25);
            $table->string("nomor_telepone", 25);
            $table->string("jabatan", 25);
            $table->string("nama_akun_rekening", 25);
            $table->string("nama_bank", 25);
            $table->string("nomor_rekening_bank", 25);
            $table->string("kantor_cabang_bank", 25);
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
        Schema::dropIfExists('lembaga_penyaluran_pumk');
    }
}
