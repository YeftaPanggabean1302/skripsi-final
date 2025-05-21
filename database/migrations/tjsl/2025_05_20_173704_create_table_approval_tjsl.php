<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateTableApprovalTjsl extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('approval_tjsl', function (Blueprint $table) {
            $table->id();
            $table->string('requestable_type')->nullable();
            $table->bigInteger('requestable_id')->nullable();
            $table->foreignId('request_users_tjsl_id')->nullable();
            $table->foreignId('request_status_tjsl_id')->nullable();
            $table->foreignId('approval_users_tjsl_id')->nullable();
            $table->foreignId('approval_status_tjsl_id')->nullable();
            $table->string('appoval_name')->nullable();
            $table->date('approval_date')->nullable();
            $table->string('notes')->nullable();
            $table->timestamps();
            $table->softDeletes();
            $table->bigInteger('created_by')->nullable();
            $table->bigInteger('updated_by')->nullable();
            $table->bigInteger('deleted_by')->nullable();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('approval_tjsl');
    }
}
