<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AddColumnInJadwalAngsuran extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('kartu_angsuran_pumk', function (Blueprint $table) {
            $table->integer('grace_periode')->nullable()->after('status'); // Tambahkan kolom grace_periode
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
            $table->dropColumn('grace_periode');
        });
    }
}
