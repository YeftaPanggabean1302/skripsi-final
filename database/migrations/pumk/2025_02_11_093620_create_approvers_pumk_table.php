<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateApproversPumkTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('approvers_pumk', function (Blueprint $table) {
            $table->id();
            $table->foreignId('rule_pumk_id');
            $table->integer('order');
            $table->foreignId('role_id');
            $table->foreignId('request_status_pumk_id')->nullable();
            $table->foreignId('next_request_status_pumk_id')->nullable();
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
        Schema::dropIfExists('approvers_pumk');
    }
}
