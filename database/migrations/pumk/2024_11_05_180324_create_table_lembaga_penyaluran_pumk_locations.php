<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateTableLembagaPenyaluranPumkLocations extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create("lembaga_penyaluran_details_pumk_locations", function (Blueprint $table) {
            $table->id();
            $table->foreignId("lembaga_penyaluran_details_pumk_id");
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
        Schema::dropIfExists("lembaga_penyaluran_details_pumk_locations");
    }
}
