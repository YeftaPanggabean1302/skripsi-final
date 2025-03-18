<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class ChangeColumnTypeAddressMitraBinaan extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('mitra_binaan_details_pumk', function (Blueprint $table) {
            $table->text("alamat_mitra_binaan")->change()->nullable();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('mitra_binaan_details_pumk', function (Blueprint $table) {
            $table->string("alamat_mitra_binaan", 255)->change()->nullable();
        });
    }
}
