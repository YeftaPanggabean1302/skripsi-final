<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateNotificationSettingsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('notification_settings', function (Blueprint $table) {
            $table->id();
            $table->string('module');
            $table->string('sub_module')->nullable();
            $table->boolean('is_trigger')->default(false);
            $table->string('trigger_status')->nullable();
            $table->string('subject');
            $table->text('body');
            $table->foreignId('reminder_id')->nullable()->constrained();
            $table->boolean('is_send_to_owner')->default(true);
            $table->boolean('is_whatsapp')->default(false);
            $table->boolean('is_email')->default(false);
            $table->boolean('is_app')->default(true);
            $table->boolean('is_active')->default(true);
            $table->foreignId('created_by')->constrained('users');
            $table->foreignId('updated_by')->constrained('users');
            $table->foreignId('deleted_by')->nullable()->constrained('users');
            $table->timestamps();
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
        Schema::dropIfExists('notification_settings');
    }
}
