<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AddTanggalMulaiAngsuranToKartuAngsuranPumkTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('kartu_angsuran_pumk', function (Blueprint $table) {
            $table->date('tanggal_mulai_angsuran')->nullable()->after('tanggal_pengajuan');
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
            $table->dropColumn('tanggal_mulai_angsuran');
        });
    }
}
