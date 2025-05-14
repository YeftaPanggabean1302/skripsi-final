<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class ChangeLengthModulesInHistoryChangesLogTjsl extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('history_changes_log_tjsl', function (Blueprint $table) {
            $table->string('modules', 100)->change();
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
            $table->string('modules', 50)->change();
        });
    }
}
