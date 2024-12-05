<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AddTahunColumnToKartuAngsuranPumkTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('kartu_angsuran_pumk', function (Blueprint $table) {
            $table->year('tahun')->nullable()->after('angsuran'); // Adds 'tahun' column after 'angsuran'
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('kartu_angsuran_pumk', function (Blueprint $table) {
            $table->dropColumn('tahun'); // Drops the 'tahun' column
        });
    }
}
