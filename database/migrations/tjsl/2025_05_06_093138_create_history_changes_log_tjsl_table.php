<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateHistoryChangesLogTjslTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('history_changes_log_tjsl', function (Blueprint $table) {
            $table->id();
            $table->string("modules", 25);
            $table->bigInteger("ids_primary_module");
            $table->string("actions", 50);
            $table->bigInteger("created_by");
            $table->bigInteger("updated_by");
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
        Schema::dropIfExists('history_changes_log_tjsl');
    }
}
