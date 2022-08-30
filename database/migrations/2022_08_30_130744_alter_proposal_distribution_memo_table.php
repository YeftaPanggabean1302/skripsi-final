<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AlterProposalDistributionMemoTable extends Migration
{
     /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('proposal_distribution_memos', function (Blueprint $table) {
            $table->dropForeign(['created_by']);
            $table->dropForeign(['updated_by']);
            $table->dropForeign(['deleted_by']);
            $table->dropColumn(['created_by', 'updated_by', 'deleted_by']);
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
            $table->foreignId('created_by')->constrained('users')->after('created_at');
            $table->foreignId('updated_by')->constrained('users')->after('updated_at');
            $table->foreignId('deleted_by')->nullable()->constrained('users')->after('created_at');;
        });
    }
}
