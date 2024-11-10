<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class ChangeNotnullTableLembagaPenyaluran extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('lembaga_penyaluran_pumk', function (Blueprint $table) {
            $table->string("nama_lembaga_penyalur", 25)->nullable(false)->change();
            $table->string("alamat_lembaga_penyalur", 200)->nullable(false)->change();
            $table->string("nama_pic", 25)->nullable(false)->change();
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
            $table->string("nama_lembaga_penyalur", 25)->nullable()->change();
            $table->string("alamat_lembaga_penyalur", 200)->nullable()->change();
            $table->string("nama_pic", 25)->nullable()->change();
        });
    }
}
