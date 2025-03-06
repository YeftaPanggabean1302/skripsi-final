<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class ChangeIsActiveTableNotificationPumk extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('notification_pumk', function (Blueprint $table) {
            $table->foreignId("is_active")->change()->default(1);
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('notification_pumk', function (Blueprint $table) {
            $table->bigInteger("is_active")->change()->default(1);
        });
    }
}
