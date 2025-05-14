<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AddColumnJumlahPenerimaBantuanProposalTjsl extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('proposal_tjsl', function (Blueprint $table) {
            $table->string('jumlah_penerima_bantuan')->nullable()->after('deskripsi');
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('proposal_tjsl', function (Blueprint $table) {
            $table->dropColumn('jumlah_penerima_bantuan');
        });
    }
}
