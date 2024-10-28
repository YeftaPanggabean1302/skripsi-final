<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateSpmPumTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('spm_pum_pumk', function (Blueprint $table) {
            $table->id();
            $table->foreignId('assessment_pumk_id');
            $table->string("status", 10);
            $table->text("upload_file_invoice");
            $table->text("upload_file_kwitansi");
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
        Schema::dropIfExists('spm_pum_pumk');
    }
}
