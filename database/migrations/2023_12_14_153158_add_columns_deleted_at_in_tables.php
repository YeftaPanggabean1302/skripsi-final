<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AddColumnsDeletedAtInTables extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('fpkks', function (Blueprint $table) {
            $table->softDeletes();
        });

        Schema::table('basts', function (Blueprint $table) {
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
        Schema::table('fpkks', function (Blueprint $table) {
            $table->dropSoftDeletes();
        });

        Schema::table('basts', function (Blueprint $table) {
            $table->dropSoftDeletes();
        });
    }
}
