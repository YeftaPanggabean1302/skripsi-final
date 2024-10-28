<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateMemoPenyaluranTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('memo_penyaluran_pumk', function (Blueprint $table) {
            $table->id();
            $table->foreignId('assessment_pumk_id');
            $table->string("nama_file_memo", 50);
            $table->string("nomor_memo", 50);
            $table->string("perihal", 255);
            $table->date("tanggal_memo");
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
        Schema::dropIfExists('memo_penyaluran_pumk');
    }
}
