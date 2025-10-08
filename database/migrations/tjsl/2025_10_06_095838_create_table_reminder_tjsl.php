<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateTableReminderTjsl extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('reminder_tjsl', function (Blueprint $table) {
            $table->id();
            $table->text('requestable_type')->nullable();
            $table->bigInteger('requestable_id')->nullable();
            $table->text('message');
            $table->timestamps();
            $table->softDeletes();
            $table->text('to_role')->nullable();
            $table->text('to_user')->nullable();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('reminder_tjsl');
    }
}
