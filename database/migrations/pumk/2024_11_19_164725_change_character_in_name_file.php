<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class ChangeCharacterInNameFile extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('lembaga_penyaluran_pumk', function (Blueprint $table) {
            $table->string("nama_lembaga_penyalur", 150)->nullable(true)->change();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('lembaga_penyaluran_pumk', function (Blueprint $table) {
            $table->string("nama_lembaga_penyalur", 25)->nullable(true)->change();
        });
    }
}
