<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateVerifikasiTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('verifikasi_pumk', function (Blueprint $table) {
            $table->id();
            $table->foreignId('assessment_pumk_id');
            $table->string("nama_file_verifikasi", 50);
            $table->string("nomor_perjanjian", 50);
            $table->date("tanggal_verifikasi");
            $table->text("upload_file");
            $table->string("status", 10);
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
        Schema::dropIfExists('verifikasi_pumk');
    }
}
