<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AddColumnsTotalPembayaran extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('kartu_angsuran_pumk', function (Blueprint $table) {
            $table->integer('total_bayar_ke_SMI')->nullable()->after('status'); // Tambahkan kolom total_bayar_ke_SMI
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
            $table->dropColumn('total_bayar_ke_SMI');
        });
    }
}
