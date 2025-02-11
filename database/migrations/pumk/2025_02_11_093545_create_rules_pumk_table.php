<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateRulesPumkTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('rules_pumk', function (Blueprint $table) {
            $table->id();
            $table->foreignId('module_pumk_id');
            $table->foreignId('rule_type_id')->nullable();
            $table->foreignId('requester_role_id')->nullable();
            $table->integer('value_min')->nullable();
            $table->integer('value_max')->nullable();
            $table->timestamps();
            $table->bigInteger('created_by');
            $table->bigInteger('updated_by');
            $table->softDeletes();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('rules_pumk');
    }
}
