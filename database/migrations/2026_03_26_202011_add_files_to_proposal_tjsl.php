<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AddFilesToProposalTjsl extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('proposal_tjsl', function (Blueprint $table) {
            $table->string('file_surat_pernyataan')->nullable()->after('dokument');
            $table->string('file_pks')->nullable()->after('file_surat_pernyataan');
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
            $table->dropColumn(['file_surat_pernyataan', 'file_pks']);
        });
    }
}
