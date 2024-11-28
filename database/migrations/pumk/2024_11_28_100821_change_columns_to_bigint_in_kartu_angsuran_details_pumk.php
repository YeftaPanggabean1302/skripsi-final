<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class ChangeColumnsToBigintInKartuAngsuranDetailsPumk extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('kartu_angsuran_details_pumk', function (Blueprint $table) {
            $table->bigInteger('pokok')->change();
            $table->bigInteger('nilai_angsuran_per_bulan')->change();
            $table->bigInteger('jasa_admin_porsi_BUMN')->change();
            $table->bigInteger('jasa_admin_porsi_BAV_PMVD')->change();
            $table->bigInteger('total_bayar_ke_SMI')->change();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('kartu_angsuran_details_pumk', function (Blueprint $table) {
            $table->integer('pokok')->change();
            $table->integer('nilai_angsuran_per_bulan')->change();
            $table->integer('jasa_admin_porsi_BUMN')->change();
            $table->integer('jasa_admin_porsi_BAV_PMVD')->change();
            $table->integer('total_bayar_ke_SMI')->change();
        });
    }
}
