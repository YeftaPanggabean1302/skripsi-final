<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class MakeKalkulatorEkonomiTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create("kalkulator_ekonomi_pumk", function (Blueprint $table) {
            $table->id();
            $table->foreignId("lembaga_penyaluran_pumk_id");
            $table->date("kalkulator_date");
            $table->json("kalkulator");
            $table->bigInteger("created_by");
            $table->bigInteger("updated_by");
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
        Schema::dropIfExists("kalkulator_ekonomi_pumk");
    }
}
