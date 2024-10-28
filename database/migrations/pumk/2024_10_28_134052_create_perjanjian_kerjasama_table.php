<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreatePerjanjianKerjasamaTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('perjanjian_kerjasama_pumk', function (Blueprint $table) {
            $table->id();
            $table->foreignId('assessment_pumk_id');
            $table->string("nama_file_pks", 50);
            $table->string("nomor_pks", 50);
            $table->string("nama_pks", 50);
            $table->date("tanggal_pks");
            $table->string("nama_pihak_kedua", 50);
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
        Schema::dropIfExists('perjanjian_kerjasama_pumk');
    }
}
