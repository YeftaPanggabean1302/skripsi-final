<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class ChangeBeneficiaryRelationInProposalsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('proposals', function (Blueprint $table) {
            $table->renameColumn('number_of_beneficary', 'number_of_beneficiary');
            $table->foreign('beneficiary_id')->references('id')->on('beneficiaries');
            $table->bigInteger('beneficiary_id')->nullable(false)->change();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('proposals', function (Blueprint $table) {
            $table->renameColumn('number_of_beneficiary', 'number_of_beneficary');
            $table->dropForeign('proposal_beneficiary_id_foreign');
            $table->bigInteger('beneficiary_id')->nullable()->change();
        });
    }
}
