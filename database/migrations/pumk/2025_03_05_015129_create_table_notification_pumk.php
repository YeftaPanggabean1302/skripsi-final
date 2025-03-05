<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateTableNotificationPumk extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('notification_pumk', function (Blueprint $table) {
            $table->id();
            $table->string("media", 25)->default("system");
            $table->string("modul", 25)->default("covenants");
            $table->string("subject", 200)->default("-")->nullable();
            $table->string("trigger", 25)->default("general")->nullable();
            $table->string("schedule", 20)->default("d+")->nullable();
            $table->text("due")->nullable();
            $table->string("cc")->nullable();
            $table->string("bcc")->nullable();
            $table->text("message")->nullable();
            $table->bigInteger("is_active")->default(1);
            $table->timestamps();
            $table->softDeletes();
            $table->bigInteger("created_by");
            $table->bigInteger("updated_by");
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('notification_pumk');
    }
}
