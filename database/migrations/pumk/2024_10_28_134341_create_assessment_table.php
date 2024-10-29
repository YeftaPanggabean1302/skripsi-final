<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateAssessmentTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('assessment_pumk', function (Blueprint $table) {
            $table->id();
            $table->foreignId('lembaga_penyalur_pumk_id');
            $table->string("nama_file_assessment", 50);
            $table->date("tanggal_assessment");
            $table->string("tahun_penyaluran", 10);
            $table->string("sektor_bantuan", 10);
            $table->bigInteger("jumlah_anggaran");
            $table->string("jumlah_mitra_binaan", 50);
            $table->text("upload_file");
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
        Schema::dropIfExists('assessment_pumk');
    }
}
