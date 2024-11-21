<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateMitraBinaanDetailsPumkTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::dropIfExists('mitra_binaan_details_pumk');
        
        Schema::create('mitra_binaan_details_pumk', function (Blueprint $table) {
            $table->bigIncrements('id_mitra_binaan_details');
            $table->string('nama_mitra_binaan');
            $table->string('nik')->nullable();
            $table->string('alamat_mitra_binaan');
            $table->string('nomor_telepon');
            $table->string('jenis_usaha')->nullable();
            $table->unsignedBigInteger('id_sektor_penyaluran')->nullable(); // FK to sektor_penyaluran
            $table->decimal('jumlah_pembiayaan', 15, 2)->nullable();
            $table->timestamps(); // created_at and updated_at
            $table->softDeletes(); // deleted_at
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('mitra_binaan_details_pumk');
    }
}
