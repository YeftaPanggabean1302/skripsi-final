<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AddFinancialPicIdToProposalTjslTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('proposal_tjsl', function (Blueprint $table) {
            $table->unsignedBigInteger('financial_pic_id')->nullable()->after('users_pic_id');
            $table->foreign('financial_pic_id')->references('id')->on('users');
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
            if (Schema::hasColumn('proposal_tjsl', 'financial_pic_id')) {
                $table->dropForeign(['financial_pic_id']);
                $table->dropColumn('financial_pic_id');
            }
        });
    }
}
