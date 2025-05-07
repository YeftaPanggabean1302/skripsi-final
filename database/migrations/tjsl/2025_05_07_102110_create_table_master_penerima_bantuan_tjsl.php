<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateTableMasterPenerimaBantuanTjsl extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('master_lembaga_penerima_bantuan_tjsl', function (Blueprint $table) {
            $table->id();
            $table->string('nama');
            $table->string('pic_penerima');
            $table->string('pic_kontak');
            $table->text('alamat');
            $table->string('longitude')->nullable();
            $table->string('latitude')->nullable();
            $table->string('wilayah_id');
            $table->string('location_id');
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
        Schema::dropIfExists('master_lembaga_penerima_bantuan_tjsl');
    }
}
