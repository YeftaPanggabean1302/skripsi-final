<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class ExpandActionsColumnInHistoryLogPumk extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table("history_changes_log_pumk", function (Blueprint $table) {
            $table->text("actions")->change();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table("history_changes_log_pumk", function (Blueprint $table) {
            $table->string("actions", 50)->change();
        });
    }
}
