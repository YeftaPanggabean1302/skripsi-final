<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AddColumsInNotificationSettingsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('notification_settings', function (Blueprint $table) {
            $table->string('subject')->nullable()->change();
            $table->foreignId('to_id')->nullable()->constrained('users');
            $table->text('cc')->nullable();
            $table->text('bcc')->nullable();

            $table->dropConstrainedForeignId('reminder_id');
            $table->dropColumn([
                'sub_module',
                'is_trigger',
                'trigger_status',
                'is_send_to_owner',
                'is_app',
            ]);
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('notification_settings', function (Blueprint $table) {
            $table->dropConstrainedForeignId('to_id');
            $table->dropColumn([
                'cc',
                'bcc',
            ]);

            $table->string('sub_module')->nullable();
            $table->boolean('is_trigger')->default(false);
            $table->string('trigger_status')->nullable();
            $table->foreignId('reminder_id')->nullable()->constrained();
            $table->boolean('is_send_to_owner')->default(true);
            $table->boolean('is_app')->default(true);
        });
    }
}
