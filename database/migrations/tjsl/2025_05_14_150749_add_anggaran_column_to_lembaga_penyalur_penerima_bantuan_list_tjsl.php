<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AddAnggaranColumnToLembagaPenyalurPenerimaBantuanListTjsl extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('lembaga_penyalur_penerima_bantuan_list_tjsl', function (Blueprint $table) {
            $table->renameColumn('master_lembaga_penyalur_bantuan_id', 'master_lembaga_penerima_bantuan_id');
            $table->date('bulan_penerima_bantuan')->nullable()->after('master_lembaga_penyalur_bantuan_id');
            $table->bigInteger('jumlah_anggaran_bantuan')->nullable()->after('bulan_penerima_bantuan');
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('lembaga_penyalur_penerima_bantuan_list_tjsl', function (Blueprint $table) {
            $table->renameColumn('master_lembaga_penerima_bantuan_id', 'master_lembaga_penyalur_bantuan_id');
            $table->dropColumn(['bulan_penerima_bantuan', 'jumlah_anggaran_bantuan']);
        });
    }
}
