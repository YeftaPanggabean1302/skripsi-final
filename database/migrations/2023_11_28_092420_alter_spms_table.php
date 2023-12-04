<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AlterSpmsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('spms', function(Blueprint $table) {
            $table->string('spm_number')->nullable()->change();
            $table->integer('spm_type')->nullable()->change();
            $table->string('beneficiary_name')->nullable()->change();
            $table->float('payment_amount')->nullable()->change();
            $table->string('payment_type')->nullable()->change();
            $table->string('status')->nullable()->change();
            $table->bigInteger('proposal_id')->nullable()->change();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('spms', function(Blueprint $table) {
            $table->string('spm_number')->nullable(false)->change();
            $table->integer('spm_type')->nullable(false)->change();
            $table->string('beneficiary_name')->nullable(false)->change();
            $table->float('payment_amount')->nullable(false)->change();
            $table->string('payment_type')->nullable(false)->change();
            $table->string('status')->nullable(false)->change();
            $table->bigInteger('proposal_id')->nullable(false)->change();
        });
    }
}
