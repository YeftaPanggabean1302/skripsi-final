<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateCovenantsPumkTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('covenants_pumk', function (Blueprint $table) {
            $table->id();
            $table->foreignId('module_pumk_id');
            $table->string('tahun_penyaluran', 10);
            $table->foreignId('lembaga_penyaluran_details_pumk_id');
            $table->foreignId('sektor_penyaluran_pumk_id');
            $table->foreignId('pks_id');
            $table->string('pasal');
            $table->string('periode');
            $table->string('nama_dokumen');
            $table->string('status', 10)->default('draft');
            $table->timestamps();
            $table->bigInteger('created_by');
            $table->bigInteger('updated_by');
            $table->softDeletes();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('covenants_pumk');
    }
}
