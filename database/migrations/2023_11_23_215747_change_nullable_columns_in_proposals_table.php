<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class ChangeNullableColumnsInProposalsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('proposals', function (Blueprint $table) {
            $table->string('title')->nullable()->change();
            $table->string('type')->nullable()->change();
            $table->unsignedBigInteger('sector_id')->nullable()->change();
            $table->unsignedBigInteger('stakeholder_id')->nullable()->change();
            $table->unsignedBigInteger('beneficiary_id')->nullable()->change();
            $table->integer('number_of_beneficiary')->nullable()->change();
            $table->unsignedBigInteger('location_id')->nullable()->change();
            $table->decimal('proposed_budget', 15, 0)->nullable()->change();
            $table->decimal('approved_budget', 15, 0)->nullable()->change();
            $table->text('description')->nullable()->change();
            $table->string('phase', 30)->nullable()->change();
            $table->boolean('need_a_survey')->nullable()->change();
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
            $table->string('title')->nullable(false)->change();
            $table->string('type')->nullable(false)->change();
            $table->unsignedBigInteger('sector_id')->nullable(false)->change();
            $table->unsignedBigInteger('stakeholder_id')->nullable(false)->change();
            $table->unsignedBigInteger('beneficiary_id')->nullable(false)->change();
            $table->integer('number_of_beneficiary')->nullable(false)->change();
            $table->unsignedBigInteger('location_id')->nullable(false)->change();
            $table->decimal('proposed_budget', 15, 0)->nullable(false)->change();
            $table->decimal('approved_budget', 15, 0)->nullable(false)->change();
            $table->text('description')->nullable(false)->change();
            $table->string('phase', 30)->nullable(false)->change();
            $table->boolean('need_a_survey')->nullable(false)->change();
        });
    }
}
