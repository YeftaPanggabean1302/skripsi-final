<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AddColumnTableSuratPernyataan extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('surat_pernyataan_tjsl', function (Blueprint $table) {
            $table->bigInteger('status_id')->after('dokument')->default(2);
            $table->string('tahun', 4)->after('proposal_id')->nullable();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('surat_pernyataan_tjsl', function (Blueprint $table) {
            $table->dropColumn('status_id');
            $table->dropColumn('tahun');
        });
    }
}
