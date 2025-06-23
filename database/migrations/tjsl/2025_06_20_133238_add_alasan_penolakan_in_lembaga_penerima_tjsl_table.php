<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AddAlasanPenolakanInLembagaPenerimaTjslTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('lembaga_penerima_bantuan_tjsl', function (Blueprint $table) {
            $table->text('alasan_penolakan')->nullable()->after('deskripsi');
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('lembaga_penerima_tjsl', function (Blueprint $table) {
            $table->dropColumn('alasan_penolakan');
        });
    }
}
