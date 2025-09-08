<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateTableSektorPenyaluranDonutAndBarchart extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('sektor_penyaluran_regulator_donut_and_barchart_tjsl', function (Blueprint $table) {
            $table->id();
            $table->year('tahun');
            $table->foreignId('spm_pum_id');
            $table->foreignId('termin_id');
            $table->foreignId('tema_id');
            $table->foreignId('stakeholder_id');
            $table->foreignId('wilayah_id');
            $table->bigInteger('realisasi')->default(0);
            $table->timestamps();
            $table->softDeletes();
            $table->string('created_by')->nullable();
            $table->string('updated_by')->nullable();
            $table->string('deleted_by')->nullable();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('sektor_penyaluran_regulator_donut_and_barchart_tjsl');
    }
}
