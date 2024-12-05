<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateFpkkTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('fpkk_pumk', function (Blueprint $table) {
            $table->id();
            $table->foreignId('assessment_pumk_id');
            $table->string("nama_file_fpkk", 50);
            $table->string("nomor_fpkk", 50);
            $table->string("nama_kegiatan", 50);
            $table->date("tanggal_fpkk");
            $table->bigInteger("estimasi_biaya");
            $table->date("waktu_pelaksanaan");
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
        Schema::dropIfExists('fpkk_pumk');
    }
}
