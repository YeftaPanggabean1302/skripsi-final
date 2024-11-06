<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateTableLembagaPenyalurDetails extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create("lembaga_penyaluran_details_pumk", function (Blueprint $table) {
            $table->id();
            $table->foreignId("lembaga_penyaluran_pumk_id");
            $table->string("tahun_penyaluran", 10);
            $table->bigInteger("jumlah_anggaran_pumk");
            $table->foreignId("locations_id");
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
        Schema::dropIfExists("lembaga_penyaluran_details_pumk");
    }
}
