<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateRekapPenyaluranPumkTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('rekap_penyaluran_pumk', function (Blueprint $table) {
            $table->id();
            $table->foreignId('id_lembaga_penyaluran_details_pumk');
            $table->date('tanggal_mulai')->nullable();
            $table->string('tanggal_mulai_by')->nullable();
            $table->date('update_terakhir')->nullable();
            $table->string('update_terakhir_by')->nullable();
            $table->string('status_terkini')->nullable();
            $table->string('tahapan_selanjutnya')->nullable();
            $table->bigInteger("created_by");
            $table->bigInteger("updated_by")->nullable();
            $table->timestamps();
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
        Schema::dropIfExists('rekap_penyaluran_pumk');
    }
}
