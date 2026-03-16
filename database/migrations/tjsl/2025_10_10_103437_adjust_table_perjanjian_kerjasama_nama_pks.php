<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AdjustTablePerjanjianKerjasamaNamaPks extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('perjanjian_kerjasama_tjsl', function (Blueprint $table) {
            $table->text('nama_pks')->nullable()->change();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('perjanjian_kerjasama_tjsl', function (Blueprint $table) {
            $table->string('nama_pks', 255)->nullable()->change();
        });
    }
}
