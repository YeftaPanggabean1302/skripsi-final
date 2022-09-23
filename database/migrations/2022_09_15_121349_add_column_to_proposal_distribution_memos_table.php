<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AddColumnToProposalDistributionMemosTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('proposal_distribution_memos', function (Blueprint $table) {
            $table->boolean('is_assigned_to_fpkk')->default(false);
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('proposal_distribution_memos', function (Blueprint $table) {
            $table->dropColumn('is_assigned_to_fpkk');
        });
    }
}
