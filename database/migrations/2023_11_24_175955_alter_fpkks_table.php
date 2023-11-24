<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AlterFpkksTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('fpkks', function(Blueprint $table) {
            $table->string('fpkk_number', 100)->nullable()->change();
            $table->decimal('allocated_budget', 15, 2)->nullable()->change();
            // $table->tinyInteger('fpkk_type')->default(1)->nullable()->change();
            $table->date('implementation_start_date')->nullable()->change();
            $table->date('implementation_end_date')->nullable()->change();
            $table->string('activity_name', 100)->nullable()->change();
            $table->text('activity_description')->nullable()->change();
            $table->string('status', 30)->nullable()->change();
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
        Schema::table('fpkks', function(Blueprint $table) {
            $table->string('fpkk_number', 100)->nullable(false)->change();
            $table->decimal('allocated_budget', 15, 2)->nullable(false)->change();
            // $table->tinyInteger('fpkk_type')->default(1)->nullable(false)->change();
            $table->date('implementation_start_date')->nullable(false)->change();
            $table->date('implementation_end_date')->nullable(false)->change();
            $table->string('activity_name', 100)->nullable(false)->change();
            $table->text('activity_description')->nullable(false)->change();
            $table->string('status', 30)->nullable(false)->change();
            $table->bigInteger('proposal_id')->nullable(false)->change();
        });
    }
}
