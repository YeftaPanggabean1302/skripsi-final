<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class ChangeTypeColumnAngsuran extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table("kartu_angsuran_pumk", function (Blueprint $table) {
            $table->bigInteger("angsuran")->change();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table("kartu_angsuran_pumk", function (Blueprint $table) {
            $table->string("angsuran", 25)->change();
        });
    }
}
