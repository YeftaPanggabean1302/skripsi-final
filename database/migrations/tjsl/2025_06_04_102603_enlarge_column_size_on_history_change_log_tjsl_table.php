<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class EnlargeColumnSizeOnHistoryChangeLogTjslTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('history_changes_log_tjsl', function (Blueprint $table) {
            // Increase the size of the 'change_log' column to 65535 characters
            $table->text('actions')->change();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('history_changes_log_tjsl', function (Blueprint $table) {
            // Revert the 'change_log' column back to its original size
            $table->string('actions', 255)->change();
        });
    }
}
