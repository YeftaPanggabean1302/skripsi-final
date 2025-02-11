<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateApprovalsPumkTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('approvals_pumk', function (Blueprint $table) {
            $table->id();
            $table->morphs('requestable');
            $table->foreignid('requester_user_pumk_id');
            $table->foreignid('request_status_pumk_id');
            $table->foreignid('approver_pumk_id');
            $table->foreignid('approval_status_pumk_id');
            $table->foreignid('approval_by_user_pumk_id');
            $table->string('approval_by_user_name')->nullable();
            $table->dateTime('approval_date');
            $table->text('remarks')->nullable();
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
        Schema::dropIfExists('approvals_pumk');
    }
}
