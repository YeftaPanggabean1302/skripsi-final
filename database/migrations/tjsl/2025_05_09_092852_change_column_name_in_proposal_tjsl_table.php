<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class ChangeColumnNameInProposalTjslTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('proposal_tjsl', function (Blueprint $table) {
            $table->renameColumn('tanggal_proposal', 'tanggal_proposal');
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
            $table->renameColumn('tanggal_proposal', 'tanggal_proposa');
        });
    }
}
