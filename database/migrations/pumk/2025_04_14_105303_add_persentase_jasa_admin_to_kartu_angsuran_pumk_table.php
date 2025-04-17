<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AddPersentaseJasaAdminToKartuAngsuranPumkTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('kartu_angsuran_pumk', function (Blueprint $table) {
            $table->integer('persentase_jasa_admin_porsi_BUMN')->default(5);
            $table->integer('persentase_jasa_admin_porsi_BAV_PMVD')->default(95);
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
            $table->dropColumn('persentase_jasa_admin_porsi_BUMN');
            $table->dropColumn('persentase_jasa_admin_porsi_BAV_PMVD');
        });
    }
}
