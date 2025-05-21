<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class RemakeStakeholderTjslTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('stakeholder_tjsl', function (Blueprint $table) {
            $table->id();
            $table->foreignId('jenis_stakeholder_id');
            $table->foreignId('partai_id')->nullable();
            $table->string('komisi')->nullable();
            $table->string('nama_narahubung')->nullable();
            $table->string("nomor_kontak_narahubung")->nullable();
            $table->string("email_narahubung")->nullable();
            $table->string("nama_wilayah")->nullable();
            $table->string("jabatan")->nullable();
            $table->string("nama_lembaga")->nullable();
            $table->string("nama_pengusul")->nullable();
            $table->string("nama_pemda")->nullable();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('stakeholder_tjsl');
    }
}
